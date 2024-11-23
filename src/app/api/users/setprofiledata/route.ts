import redis from "@/helper/redis";
import ProfileData from "@/models/ProfileDataModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { uid, firstName, lastName, email, phone, address, city } = reqBody;
    const fetchedProfileData = await ProfileData.findOne({ uid: String(uid) });
    // new data in profile data
    if (!fetchedProfileData) {
      const newProfileData = new ProfileData({
        uid,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
      });
      const savedProfileData = await newProfileData.save();
      if (savedProfileData) {
        await redis.set(
          `profileData/${uid}`,
          JSON.stringify(savedProfileData),
          "EX",
          60 * 60
        );

        return NextResponse.json({
          msg: "New Profile Data Added",
          savedProfileData,
          statusCode: 200,
        });
      } else {
        return NextResponse.json({
          msg: "Failed to add New Profile Data",
          statusCode: 204,
        });
      }
    }
    // there is existing data
    const updatedProfileData = await ProfileData.findOneAndUpdate(
      { uid: String(uid) }, // Filter
      { $set: { firstName, lastName, email, phone, address, city } }
    );
    if (updatedProfileData) {
      const updatedAgain = {
        _id: fetchedProfileData._id,
        uid,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        createdAt: fetchedProfileData.createdAt,
        updatedAt: fetchedProfileData.updatedAt,
        __v: 0,
      };

      await redis.set(
        `profileData/${uid}`,
        JSON.stringify(updatedAgain),
        "EX",
        60 * 60
      );
      return NextResponse.json({
        msg: "Sucessfully updated",
        updatedAgain,
        statusCode: 200,
      });
    } else {
      return NextResponse.json({
        msg: "Found exising profiledata. failed to update",
        statusCode: 204,
      });
    }
  } catch (error: any) {
    return NextResponse.json({
      msg: "Internal server error in setprofiledata route",
      error: error,
      statusCode: 204,
    });
  }
}
