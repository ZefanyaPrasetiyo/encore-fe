import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
const SCANNER_KEY = process.env.SCANNER_KEY || "encore-scanner-2024"
// Service token for scanner to call backend API
const SCANNER_SERVICE_TOKEN = process.env.SCANNER_SERVICE_TOKEN || ""

type Params = Promise<{ ticketCode: string }>

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { ticketCode } = await params

    // Get auth token from cookies or simple scanner key
    const token = request.cookies.get("access_token")?.value
    const scannerKey = request.headers.get("X-Scanner-Key")

    // Check authorization
    const hasToken = !!token
    const hasScannerKey = scannerKey === SCANNER_KEY

    if (!hasToken && !hasScannerKey) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    // Use service token for scanner, user token for logged-in user
    const authToken = hasToken ? token : SCANNER_SERVICE_TOKEN

    // Call backend API to get ticket details by code (not UUID)
    const response = await fetch(`${BACKEND_URL}/api/v1/tickets/code/${ticketCode}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Ticket not found" }))
      return NextResponse.json(
        { message: error.message || "Ticket not found" },
        { status: response.status }
      )
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error("Ticket validation error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}