import { NextResponse } from "next/server";

export async function GET() {
  const colleges = [
    { id: 1, name: "IIT Bombay", city: "Mumbai" },
    { id: 2, name: "IIT Delhi", city: "New Delhi" },
    { id: 3, name: "IIT Madras", city: "Chennai" },
    { id: 4, name: "IIT Kanpur", city: "Kanpur" },
  ];

  return NextResponse.json(colleges);
}
