import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/venue/${params.id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const text = await response.text();
    console.log("[GET /api/venues/[id]] Backend status:", response.status);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[GET /api/venues/[id]] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    // Wrap single object response with { data: ... } to standardize format
    // Backend returns plain object like { id, name, ... }
    // We wrap it to { data: { id, name, ... } }
    const wrappedData = Array.isArray(data) ? { data } : (data?.id ? { data } : data);

    return NextResponse.json(wrappedData, { status: response.status });
  } catch (error: any) {
    console.error("[GET /api/venues/[id]] Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    console.log("[PUT /api/venues/[id]] Payload:", body);
    console.log("[PUT /api/venues/[id]] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/venue/${params.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    console.log("[PUT /api/venues/[id]] Backend status:", response.status);

    const text = await response.text();
    console.log("[PUT /api/venues/[id]] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[PUT /api/venues/[id]] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    // Wrap single object response with { data: ... } to standardize format
    const wrappedData = Array.isArray(data) ? { data } : (data?.id ? { data } : data);

    return NextResponse.json(wrappedData, { status: response.status });
  } catch (error: any) {
    console.error("[PUT /api/venues/[id]] Error:", error.message || error);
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

    console.log("[DELETE /api/venues/[id]] Token:", token ? "present" : "missing");

    const response = await fetch(`${baseUrl}/venue/${params.id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    console.log("[DELETE /api/venues/[id]] Backend status:", response.status);

    const text = await response.text();
    console.log("[DELETE /api/venues/[id]] Backend response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("[DELETE /api/venues/[id]] JSON parse error:", e);
      return NextResponse.json(
        { error: "Invalid JSON from backend", raw: text },
        { status: 500 }
      );
    }

    // Wrap single object response with { data: ... } to standardize format
    const wrappedData = Array.isArray(data) ? { data } : (data?.id ? { data } : data);

    return NextResponse.json(wrappedData, { status: response.status });
  } catch (error: any) {
    console.error("[DELETE /api/venues/[id]] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}