import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/venue`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const text = await response.text();
    console.log("[GET /api/venues] Backend status:", response.status);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[GET /api/venues] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    // Wrap plain array response to standardized format
    const wrappedData = Array.isArray(data) ? { data } : data;

    return NextResponse.json(wrappedData, { status: response.status });
  } catch (error: any) {
    console.error("[GET /api/venues] Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    console.log("[POST /api/venues] Payload:", body);
    console.log("[POST /api/venues] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/venue`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    console.log("[POST /api/venues] Backend status:", response.status);

    const text = await response.text();
    console.log("[POST /api/venues] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[POST /api/venues] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    // Wrap plain object response if needed
    const wrappedData = Array.isArray(data) ? { data } : data;

    return NextResponse.json(wrappedData, { status: response.status });
  } catch (error: any) {
    console.error("[POST /api/venues] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}