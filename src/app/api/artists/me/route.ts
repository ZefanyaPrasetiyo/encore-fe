import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    if (!token) {
      return NextResponse.json(
        { error: "Authentication token required" },
        { status: 401 }
      );
    }

    console.log("[GET /api/artists/me] Token length:", token?.length);
    console.log("[GET /api/artists/me] Full URL:", `${baseUrl}/artists/me`);

    const response = await fetch(`${baseUrl}/artists/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });

    const backendStatus = response.status;
    const text = await response.text();

    console.log("[GET /api/artists/me] Backend status:", backendStatus);
    console.log("[GET /api/artists/me] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: backendStatus });
  } catch (error: any) {
    console.error("[GET /api/artists/me] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}
