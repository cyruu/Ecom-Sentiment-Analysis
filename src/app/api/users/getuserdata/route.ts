"use server";
import { dbconnect } from "@/helper/dbconnect";
import Product from "@/models/ProductModel";
import User from "@/models/UserModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  console.log("connected");
  const reqbody = await request.json();
  const { uid } = reqbody;
  const userData = await User.find({
    _id: new mongoose.Types.ObjectId(String(uid)),
  });
  return NextResponse.json({
    msg: "User data found ",
    // savedUser,
    userData,
    statusCode: 200,
  });
}
