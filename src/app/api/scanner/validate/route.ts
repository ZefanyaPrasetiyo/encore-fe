import { NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

type Params = Promise<{ ticketCode: string }>

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { ticketCode } = await params

    // Scanner endpoint - no auth required for testing
    // For production, add proper authentication

    // Call backend API to get ticket details
    const response = await fetch(`${BACKEND_URL}/api/v1/tickets/${ticketCode}`, {
      method: "GET",
      headers: {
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
