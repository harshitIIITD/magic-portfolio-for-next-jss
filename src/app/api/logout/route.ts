import { NextResponse } from "next/server";
import * as cookie from "cookie";

export async function POST() {
  const response = NextResponse.json({ success: true }, { status: 200 });

  // Clear auth token cookie
  response.headers.set(
    "Set-Cookie",
    cookie.serialize("auth-token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 0, // Expire immediately
      sameSite: "strict",
      path: "/",
    })
  );

  return response;
}
