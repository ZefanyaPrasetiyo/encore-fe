"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Video, CheckCircle, XCircle, AlertCircle, Camera, RotateCcw, Scan, Loader2, WifiOff } from "lucide-react"

interface TicketData {
  ticketCode: string
  orderId: string
  categoryId: string
}

interface ScanResult {
  type: "success" | "error" | "warning"
  title: string
  message: string
  data?: {
    eventTitle: string
    categoryName: string
    ticketCode: string
    status: string
  }
}

export default function ScannerPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [hasPermission, setHasPermission] = useState(false)
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment")
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [torchEnabled, setTorchEnabled] = useState(false)
  const [isMarkingUsed, setIsMarkingUsed] = useState(false)
  const streamRef = useRef<MediaStream | null>(null)
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isScanningRef = useRef(false)

  // Keep ref in sync with state
  useEffect(() => {
    isScanningRef.current = isScanning
  }, [isScanning])

  // Parse QR data: TICKET|{ticketCode}|{orderId}|{categoryId}
  const parseQRData = useCallback((rawData: string): TicketData | null => {
    const parts = rawData.split("|")
    if (parts.length < 4 || parts[0] !== "TICKET") {
      return null
    }
    return {
      ticketCode: parts[1],
      orderId: parts[2],
      categoryId: parts[3],
    }
  }, [])

  // Validate ticket via API
  const validateTicket = useCallback(async (ticketCode: string) => {
    try {
      const response = await fetch(`/api/tickets/${ticketCode}/validate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Scanner-Key": "encore-scanner-2024",
        },
        credentials: "include",
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          type: "error" as const,
          title: "TIKET TIDAK VALID",
          message: data.message || `Tiket ${ticketCode} tidak ditemukan`,
        }
      }

      if (data.data?.status !== "paid") {
        const statusMessages: Record<string, string> = {
          used: "Tiket sudah digunakan",
          pending: "Tiket belum dibayar",
          refunded: "Tiket sudah direfund",
          expired: "Tiket sudah kedaluwarsa",
        }
        return {
          type: "warning" as const,
          title: "TIKET TIDAK VALID",
          message: statusMessages[data.data?.status] || "Tiket tidak valid untuk masuk",
          data: {
            eventTitle: data.data?.event?.title || "-",
            categoryName: data.data?.category?.name || "-",
            ticketCode: data.data?.ticketCode || ticketCode,
            status: data.data?.status || "unknown",
          },
        }
      }

      return {
        type: "success" as const,
        title: "TIKET VALID",
        message: "Selamat datang! Tiket valid untuk masuk.",
        data: {
          eventTitle: data.data?.event?.title || "-",
          categoryName: data.data?.category?.name || "-",
          ticketCode: data.data?.ticketCode || ticketCode,
          status: data.data?.status || "paid",
        },
      }
    } catch {
      return {
        type: "error" as const,
        title: "ERROR",
        message: "Gagal memvalidasi tiket. Coba lagi.",
      }
    }
  }, [])

  // Handle scan result
  const handleScanResult = useCallback(async (rawValue: string) => {
    setIsScanning(false)
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
    }

    const ticketData = parseQRData(rawValue)
    if (ticketData) {
      const result = await validateTicket(ticketData.ticketCode)
      setScanResult(result)
    } else {
      setScanResult({
        type: "error",
        title: "FORMAT TIDAK VALID",
        message: "QR code bukan format tiket Encore",
      })
    }
  }, [parseQRData, validateTicket])

  // Mark ticket as used
  const markTicketAsUsed = useCallback(async (ticketCode: string) => {
    setIsMarkingUsed(true)
    try {
      const response = await fetch(`/api/tickets/${ticketCode}/mark-used`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Scanner-Key": "encore-scanner-2024",
        },
        credentials: "include",
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: "Failed to mark ticket" }))
        throw new Error(error.message || "Failed to mark ticket as used")
      }

      const data = await response.json()
      return data
    } finally {
      setIsMarkingUsed(false)
    }
  }, [])

  // Scan barcode from video frame
  const scanFrame = useCallback(async () => {

    console.log("[SCAN] Frame check - isScanning:", isScanningRef.current)
    if (!videoRef.current || !canvasRef.current || !isScanningRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current

    console.log("[SCAN] Video readyState:", video.readyState, "size:", video.videoWidth, "x", video.videoHeight)
    if (video.readyState !== video.HAVE_ENOUGH_DATA) {
      return
    }

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    console.log("[SCAN] Got imageData:", imageData.width, "x", imageData.height)

    // Try BarcodeDetector API (Chrome/Edge with experimental flags)
    if ("BarcodeDetector" in window) {
      try {
        console.log("[SCAN] Trying BarcodeDetector...")
        // @ts-expect-error - BarcodeDetector is not in standard TS lib yet
        const barcodeDetector = new BarcodeDetector({ formats: ["qr_code"] })
        const barcodes = await barcodeDetector.detect(imageData)
        console.log("[SCAN] BarcodeDetector result:", barcodes.length, "codes")

        if (barcodes.length > 0) {
          const rawValue = barcodes[0].rawValue
          if (rawValue) {
            console.log("[SCAN] ✅ BarcodeDetector found:", rawValue)
            handleScanResult(rawValue)
            return
          }
        }
      } catch (error) {
        console.warn("[SCAN] BarcodeDetector failed:", error)
      }
    }

    // Fallback: Use jsQR library (works in all browsers)
    try {
      console.log("[SCAN] Trying jsQR...")
      const jsQRModule = await import("jsqr")
      const jsQR = jsQRModule.default || jsQRModule
      console.log("[SCAN] jsQR imported, type:", typeof jsQR)
      const code = jsQR(imageData.data, imageData.width, imageData.height)
      console.log("[SCAN] jsQR result:", code ? "found" : "none")
      if (code && code.data) {
        console.log("[SCAN] ✅ jsQR found:", code.data)
        handleScanResult(code.data)
      }
    } catch (error) {
      console.error("[SCAN] jsQR failed:", error)
    }scanFrame

    console.log("[DEBUG CAMERA]", {
  readyState: video.readyState,
  videoWidth: video.videoWidth,
  videoHeight: video.videoHeight,
  paused: video.paused,
  currentTime: video.currentTime,
  streamActive: streamRef.current?.active,
  trackSettings: streamRef.current
    ?.getVideoTracks()[0]
    ?.getSettings(),
})
  }, [handleScanResult])

  // Start camera
  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }

      setHasPermission(true)
      setIsScanning(true)

      // Start scanning interval
      scanIntervalRef.current = setInterval(scanFrame, 500)
    } catch (error) {
      console.error("Camera access error:", error)
      setHasPermission(false)
      setScanResult({
        type: "error",
        title: "AKSES KAMERA DITOLAK",
        message: "Izin kamera diperlukan untuk scan QR code. Silakan izinkan akses kamera di browser.",
      })
    }
  }, [facingMode, scanFrame])

  // Stop camera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
      scanIntervalRef.current = null
    }
    setIsScanning(false)
    setTorchEnabled(false)
  }, [])

  // Toggle camera (front/back)
  const toggleCamera = useCallback(() => {
    setFacingMode((prev) => (prev === "environment" ? "user" : "environment"))
  }, [])

  // Toggle torch
  const toggleTorch = useCallback(async () => {
    if (!streamRef.current) return

    try {
      const track = streamRef.current.getVideoTracks()[0]
      const capabilities = track.getCapabilities()
      if (capabilities.torch) {
        await track.applyConstraints({ advanced: [{ torch: !torchEnabled }] })
        setTorchEnabled(!torchEnabled)
      }
    } catch (error) {
      console.error("Torch toggle error:", error)
    }
  }, [torchEnabled])

  // Reset scanner
  const resetScanner = useCallback(() => {
    setScanResult(null)
    setIsScanning(true)
    scanIntervalRef.current = setInterval(scanFrame, 500)
  }, [scanFrame])

  // Check permissions on mount
  useEffect(() => {
    const checkPermission = async () => {
      try {
        const permission = await navigator.permissions.query({ name: "camera" as PermissionName })
        setHasPermission(permission.state === "granted")
        permission.onchange = () => {
          setHasPermission(permission.state === "granted")
        }
      } catch {
        setHasPermission(false)
      }
    }

    checkPermission()

    return () => {
      stopCamera()
    }
  }, [stopCamera])

  // Start camera when permission granted
  useEffect(() => {
    if (hasPermission && !streamRef.current) {
      startCamera()
    }
  }, [hasPermission, startCamera])

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-900/95 backdrop-blur border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.history.back()}
              className="text-white hover:bg-gray-800"
            >
              <Camera className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold text-white">Scan Tiket</h1>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Camera View */}
        <div className="relative mb-6">
          <div className="aspect-video rounded-2xl overflow-hidden bg-black relative">
            {/* Video Feed */}
            {hasPermission && (
              <>
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                  autoPlay
                />
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-0 h-0 pointer-events-none"
                />
              </>
            )}

            {!hasPermission && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <Camera className="h-16 w-16 text-gray-500 mb-4" />
                <h2 className="text-xl font-semibold text-white mb-2">Izin Kamera Diperlukan</h2>
                <p className="text-gray-400 max-w-xs">
                  Silakan izinkan akses kamera di browser untuk memindai QR code tiket
                </p>
              </div>
            )}

            {/* Scanning Frame Overlay */}
            {isScanning && hasPermission && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-72 h-72">
                  <div className="absolute inset-0 border-2 border-emerald-500 rounded-xl" />
                  {/* Corner brackets */}
                  {["tl", "tr", "bl", "br"].map((corner) => (
                    <div
                      key={corner}
                      className={cn(
                        "absolute w-8 h-8 border-4 border-emerald-500",
                        {
                          "top-0 left-0 rounded-tl-xl border-b-0 border-r-0": corner === "tl",
                          "top-0 right-0 rounded-tr-xl border-b-0 border-l-0": corner === "tr",
                          "bottom-0 left-0 rounded-bl-xl border-t-0 border-r-0": corner === "bl",
                          "bottom-0 right-0 rounded-br-xl border-t-0 border-l-0": corner === "br",
                        }
                      )}
                    />
                  ))}
                  {/* Scanning line animation */}
                  <div className="absolute left-0 right-0 h-0.5 bg-emerald-500 animate-scan-line" />
                </div>
              </div>
            )}

            {/* Torch button */}
            {hasPermission && (
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "absolute bottom-4 right-4 bg-black/50 hover:bg-black/70",
                  torchEnabled && "text-emerald-500"
                )}
                onClick={toggleTorch}
                disabled={!("torch" in (navigator.mediaDevices.getSupportedConstraints?.() || {}))}
              >
                <Video className={cn("h-6 w-6", torchEnabled && "text-emerald-500")} />
              </Button>
            )}

            {/* Switch camera button */}
            {hasPermission && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute bottom-4 left-4 bg-black/50 hover:bg-black/70"
                onClick={toggleCamera}
              >
                <RotateCcw className="h-6 w-6" />
              </Button>
            )}
          </div>

          {/* Scan Status Indicator */}
          {isScanning && hasPermission && (
            <div className="mt-4 flex items-center justify-center gap-2 text-emerald-500">
              <Scan className="h-5 w-5 animate-pulse" />
              <span className="font-medium">Memindai QR Code...</span>
            </div>
          )}
        </div>

        {/* Result Display */}
        {scanResult && (
          <div className="space-y-4 animate-slide-up">
            <Card className={cn(
              "border-2 transition-all",
              scanResult.type === "success" && "border-emerald-500 bg-emerald-900/20",
              scanResult.type === "error" && "border-red-500 bg-red-900/20",
              scanResult.type === "warning" && "border-amber-500 bg-amber-900/20"
            )}>
              <CardHeader className="text-center">
                <div className={cn(
                  "inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 mx-auto",
                  scanResult.type === "success" && "bg-emerald-500/20 text-emerald-500",
                  scanResult.type === "error" && "bg-red-500/20 text-red-500",
                  scanResult.type === "warning" && "bg-amber-500/20 text-amber-500"
                )}>
                  {scanResult.type === "success" && <CheckCircle className="h-8 w-8" />}
                  {scanResult.type === "error" && <XCircle className="h-8 w-8" />}
                  {scanResult.type === "warning" && <AlertCircle className="h-8 w-8" />}
                </div>
                <CardTitle className={cn(
                  "text-2xl font-bold",
                  scanResult.type === "success" && "text-emerald-400",
                  scanResult.type === "error" && "text-red-400",
                  scanResult.type === "warning" && "text-amber-400"
                )}>
                  {scanResult.title}
                </CardTitle>
                <CardDescription className="text-lg text-gray-300">
                  {scanResult.message}
                </CardDescription>
              </CardHeader>

              {scanResult.data && (
                <CardContent className="space-y-3 pt-0">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Event</p>
                      <p className="font-medium text-white">{scanResult.data.eventTitle}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Kategori</p>
                      <p className="font-medium text-white">{scanResult.data.categoryName}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Kode Tiket</p>
                      <p className="font-mono text-sm text-white break-all">{scanResult.data.ticketCode}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Status</p>
                      <p className={cn(
                        "font-medium capitalize",
                        scanResult.data.status === "paid" && "text-emerald-400",
                        scanResult.data.status === "used" && "text-gray-400",
                        scanResult.data.status === "pending" && "text-amber-400",
                        scanResult.data.status === "refunded" && "text-red-400",
                        scanResult.data.status === "expired" && "text-gray-500"
                      )}>
                        {scanResult.data.status}
                      </p>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                className="flex-1"
                onClick={resetScanner}
                variant={scanResult.type === "success" ? "default" : "outline"}
                size="lg"
              >
                {scanResult.type === "success" ? (
                  <>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Scan Tiket Lain
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-5 w-5 mr-2" />
                    Coba Lagi
                  </>
                )}
              </Button>
              {scanResult.type === "success" && (
                <Button
                  variant="outline"
                  size="lg"
                  className="px-6"
                  onClick={async () => {
                    if (!scanResult.data) return
                    try {
                      await markTicketAsUsed(scanResult.data.ticketCode)
                      setScanResult((prev) =>
                        prev
                          ? { ...prev, data: { ...prev.data!, status: "used" } }
                          : null
                      )
                    } catch (error) {
                      console.error("Mark as used failed:", error)
                    }
                  }}
                  disabled={isMarkingUsed}
                >
                  {isMarkingUsed ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    "Tandai Masuk"
                  )}
                </Button>
              )}
            </div>
          </div>
        )}

        {!scanResult && !isScanning && !hasPermission && (
          <Card className="border-red-500/50 bg-red-900/20">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
                <h3 className="text-xl font-bold text-red-400">Tidak Dapat Mengakses Kamera</h3>
                <p className="text-gray-400">
                  Silakan izinkan akses kamera di pengaturan browser, lalu refresh halaman ini.
                </p>
                <Button
                  onClick={() => window.location.reload()}
                  className="mx-auto"
                >
                  Refresh Halaman
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        {!scanResult && isScanning && (
          <Card className="border-gray-800 bg-gray-800/50">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Scan className="h-5 w-5 text-emerald-500" />
                  Cara Scan
                </h3>
                <ul className="text-gray-400 text-sm space-y-2 pl-4 list-disc">
                  <li>Arahkan kamera ke QR code pada tiket pembeli</li>
                  <li>Pastikan QR code berada di dalam frame hijau</li>
                  <li>Tunggu hingga terbaca otomatis (tidak perlu klik)</li>
                  <li>Hasil validasi akan muncul secara instan</li>
                </ul>
                <p className="text-xs text-gray-500">
                  Format QR: TICKET|&#123;ticketCode&#125;|&#123;orderId&#125;|&#123;categoryId&#125;
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <style jsx global>{`
        @keyframes scan-line {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan-line {
          animation: scan-line 2s linear infinite;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}