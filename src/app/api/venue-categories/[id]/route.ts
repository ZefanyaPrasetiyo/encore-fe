import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = req.headers.get("x-auth-token");
    const body = await req.json();

    console.log(`[PUT /api/venue-categories/:id] Category ID: ${id}`);

    const response = await fetch(`${baseUrl}/venue-category/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[PUT /api/venue-categories/:id] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = req.headers.get("x-auth-token");

    console.log(`[DELETE /api/venue-categories/:id] Category ID: ${id}`);

    const response = await fetch(`${baseUrl}/venue-category/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("[DELETE /api/venue-categories/:id] Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "API request failed" },
      { status: 500 }
    );
  }
}
