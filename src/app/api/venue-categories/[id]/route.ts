import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    console.log("[PUT /api/venue-categories/[id]] Payload:", body);
    console.log("[PUT /api/venue-categories/[id]] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/venue-category/${params.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    console.log("[PUT /api/venue-categories/[id]] Backend status:", response.status);

    const text = await response.text();
    console.log("[PUT /api/venue-categories/[id]] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[PUT /api/venue-categories/[id]] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[PUT /api/venue-categories/[id]] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get("x-auth-token");

    console.log("[DELETE /api/venue-categories/[id]] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/venue-category/${params.id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    console.log("[DELETE /api/venue-categories/[id]] Backend status:", response.status);

    const text = await response.text();
    console.log("[DELETE /api/venue-categories/[id]] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[DELETE /api/venue-categories/[id]] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[DELETE /api/venue-categories/[id]] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}