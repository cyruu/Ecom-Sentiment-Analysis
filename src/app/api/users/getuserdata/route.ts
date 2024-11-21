"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Product from "@/models/ProductModel";
import User from "@/models/UserModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { uid } = reqbody;
  let userData: any = await redis.get("userData");
  if (userData) {
    return NextResponse.json({
      msg: "Redis User data found ",
      userData: JSON.parse(userData),
      statusCode: 200,
    });
  }
  userData = await User.find({
    _id: new mongoose.Types.ObjectId(String(uid)),
  });
  if (userData) {
    await redis.set("userData", JSON.stringify(userData), "EX", 60 * 60);
    return NextResponse.json({
      msg: "User data found ",
      // savedUser,
      userData,
      statusCode: 200,
    });
  }
  return NextResponse.json({
    msg: "Failed to find User",
    statusCode: 200,
  });
}
