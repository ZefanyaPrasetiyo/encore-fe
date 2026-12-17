import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = req.headers.get("x-auth-token");
    const body = await req.json();

    console.log(`[POST /api/events/${id}/cancel] Token:`, token ? "present" : "missing");
    console.log(`[POST /api/events/${id}/cancel] Body:`, body);

    const response = await fetch(`${baseUrl}/events/${id}/cancel`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    console.log(`[POST /api/events/${id}/cancel] Backend status:`, response.status);

    const text = await response.text();
    if (!response.ok) {
      return NextResponse.json(
        { error: text || "Failed to cancel event" },
        { status: response.status }
      );
    }

    const data = text ? JSON.parse(text) : { success: true };
    return NextResponse.json(data);
  } catch (error: any) {
    console.error(`[POST /api/events/[id]/cancel] Error:`, error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
