import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, { params }: { params: { action: string } }) {
  const { action } = params;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: "API request failed" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

  try {
    const response = await fetch(`${baseUrl}/events`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: "API request failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { action: string; id: string } }) {
  const { id } = params;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

  try {
    const body = await req.json();
    const token = req.headers.get("x-auth-token");

    const response = await fetch(`${baseUrl}/events/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: "API request failed" },
      { status: 500 }
    );
  }
}
