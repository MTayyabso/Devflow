import { NextRequest, NextResponse } from "next/server";
import tickets from "@/app/database";

export async function GET(request: NextRequest) {
  return NextResponse.json(tickets);
}
