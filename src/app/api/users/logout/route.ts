import redis from "@/helper/redis";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await redis.del("jwtTokenData");
    const response = NextResponse.json({
      msg: "Logout Successful",
      statusCode: 200,
    });
    response.cookies.set("loginToken", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    return response;
  } catch (error: any) {
    return NextResponse.json({ msg: error.message, statusCode: 204 });
  }
}
