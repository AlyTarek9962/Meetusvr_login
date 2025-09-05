import { NextResponse } from "next/server";
import axios from "axios";

// POST => login
export async function POST(req) {
  try {
    const body = await req.json();

    const res = await axios.post(
      "https://api-yeshtery.dev.meetusvr.com/v1/yeshtery/token",
      body,
      { headers: { "Content-Type": "application/json" } }
    );

    return NextResponse.json(res.data);
  } catch (error) {
    console.error("Login API error:", error.response?.data || error.message);
    return NextResponse.json(
      { error: "Login failed", details: error.response?.data || null },
      { status: error.response?.status || 500 }
    );
  }
}

// GET => user info
export async function GET(req) {
  try {
    const token = req.headers.get("authorization");

    const res = await axios.get(
      "https://api-yeshtery.dev.meetusvr.com/v1/user/info",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
      }
    );

    return NextResponse.json(res.data);
  } catch (error) {
    console.error(
      "User Info API error:",
      error.response?.data || error.message
    );
    return NextResponse.json(
      { error: "User info failed", details: error.response?.data || null },
      { status: error.response?.status || 500 }
    );
  }
}
