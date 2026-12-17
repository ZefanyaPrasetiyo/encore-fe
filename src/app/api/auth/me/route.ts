import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    console.log("[GET /api/auth/me] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    console.log("[GET /api/auth/me] Backend status:", response.status);

    const text = await response.text();
    console.log("[GET /api/auth/me] Backend response:", text.substring(0, 100));

    if (!response.ok) {
      return NextResponse.json(
        { error: text || "Failed to fetch user" },
        { status: response.status }
      );
    }

    const data = JSON.parse(text);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("[GET /api/auth/me] Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
