import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
const SCANNER_KEY = process.env.SCANNER_KEY || "encore-scanner-2024"
const SCANNER_SERVICE_TOKEN = process.env.SCANNER_SERVICE_TOKEN || ""

type Params = Promise<{ ticketCode: string }>

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { ticketCode } = await params

    const token = request.cookies.get("access_token")?.value
    const scannerKey = request.headers.get("X-Scanner-Key")

    const hasToken = !!token
    const hasScannerKey = scannerKey === SCANNER_KEY

    if (!hasToken && !hasScannerKey) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    const authToken = hasToken ? token : SCANNER_SERVICE_TOKEN

    // Call backend POST /tickets/:code/validate to mark as used
    const response = await fetch(`${BACKEND_URL}/api/v1/tickets/${ticketCode}/validate`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Failed to mark ticket as used" }))
      return NextResponse.json(
        { message: error.message || "Failed to mark ticket as used" },
        { status: response.status }
      )
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error("Mark ticket as used error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}
