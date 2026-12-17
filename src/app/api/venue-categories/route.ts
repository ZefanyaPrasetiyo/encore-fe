import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/venue-category`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[GET /api/venue-categories] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");
    const body = await req.json();

    const response = await fetch(`${baseUrl}/venue-category`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[POST /api/venue-categories] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}
