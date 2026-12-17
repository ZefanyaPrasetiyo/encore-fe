import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("x-auth-token");

    console.log("[POST /api/auth/logout] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    console.log("[POST /api/auth/logout] Backend status:", response.status);

    const text = await response.text();
    console.log("[POST /api/auth/logout] Backend response:", text);

    if (!response.ok) {
      return NextResponse.json(
        { error: text || "Logout failed" },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[POST /api/auth/logout] Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
