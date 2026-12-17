import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    console.log("[GET /api/artists/:id] Artist ID:", id);

    const response = await fetch(`${baseUrl}/artists/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[GET /api/artists/:id] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    console.log("[PATCH /api/artists/:id] Artist ID:", id);
    console.log("[PATCH /api/artists/:id] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/artists/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[PATCH /api/artists/:id] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = req.headers.get("x-auth-token");

    console.log("[DELETE /api/artists/:id] Artist ID:", id);
    console.log("[DELETE /api/artists/:id] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/artists/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[DELETE /api/artists/:id] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}
