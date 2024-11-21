"use server";
import { dbconnect } from "@/helper/dbconnect";
import ProfileData from "@/models/ProfileDataModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  console.log("connected");
  const reqbody = await request.json();
  const { uid } = reqbody;
  const profileData = await ProfileData.findOne({
    uid: String(uid),
  });
  if (profileData) {
    return NextResponse.json({
      msg: "Profile data found ",
      // savedUser,
      profileData,
      statusCode: 200,
    });
  }

  return NextResponse.json({
    msg: "Failed to find Profile data ",
    statusCode: 204,
  });
}
