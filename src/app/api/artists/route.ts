import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    console.log("[POST /api/artists] Payload:", body);
    console.log("[POST /api/artists] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/artists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    console.log("[POST /api/artists] Backend status:", response.status);

    const text = await response.text();
    console.log("[POST /api/artists] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[POST /api/artists] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[POST /api/artists] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/artists`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[GET /api/artists] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}
