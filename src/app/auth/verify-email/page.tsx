"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Loader2, Mail } from "lucide-react"

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const token = searchParams.get("token")

    if (!token) {
      setStatus("error")
      setMessage("Token verifikasi tidak ditemukan")
      return
    }

    const verifyEmail = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/verify-email?token=${token}`
        )

        const data = await response.json()

        if (response.ok) {
          setStatus("success")
          setMessage(data.message || "Email berhasil diverifikasi, silakan login")
        } else {
          setStatus("error")
          setMessage(data.message || "Verifikasi gagal")
        }
      } catch (error) {
        setStatus("error")
        setMessage("Terjadi kesalahan saat verifikasi email")
      }
    }

    verifyEmail()
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-gray-800 bg-gray-900/50 backdrop-blur">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {status === "loading" && (
              <Loader2 className="h-16 w-16 text-blue-500 animate-spin" />
            )}
            {status === "success" && (
              <CheckCircle className="h-16 w-16 text-emerald-500" />
            )}
            {status === "error" && (
              <XCircle className="h-16 w-16 text-red-500" />
            )}
          </div>
          <CardTitle className="text-2xl font-bold text-white">
            {status === "loading" && "Memverifikasi Email..."}
            {status === "success" && "Verifikasi Berhasil"}
            {status === "error" && "Verifikasi Gagal"}
          </CardTitle>
          <CardDescription className="text-gray-400 mt-2">
            {message}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {status === "success" && (
            <Button
              onClick={() => router.push("/login")}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              <Mail className="h-5 w-5 mr-2" />
              Login Sekarang
            </Button>
          )}
          {status === "error" && (
            <Button
              onClick={() => router.push("/")}
              variant="outline"
              className="w-full border-gray-700 text-white hover:bg-gray-800"
            >
              Kembali ke Beranda
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
