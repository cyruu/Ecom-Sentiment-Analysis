"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import ProfileData from "@/models/ProfileDataModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { uid } = reqbody;
  let profileData: any = await redis.get(`profileData/${uid}`);
  if (profileData) {
    return NextResponse.json({
      msg: "Redis Profile data found ",
      profileData: JSON.parse(profileData),
      statusCode: 200,
    });
  }
  profileData = await ProfileData.findOne({
    uid: String(uid),
  });
  if (profileData) {
    await redis.set(
      `profileData/${uid}`,
      JSON.stringify(profileData),
      "EX",
      60 * 60
    );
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
