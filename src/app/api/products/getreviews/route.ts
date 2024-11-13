"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Review from "@/models/ReviewModel";
import { request } from "http";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
      const reqbody=await request.json();
      const pid=reqbody.pId.pId;
  
      // console.log("product Id:",pid);
   
      
    let ReviewsList: any = await redis.get(`ReviewsList/${pid}`);
    if (ReviewsList) {
        return NextResponse.json({
            msg: "Redis Review list found",
        ReviewsList: JSON.parse(ReviewsList),
        statusCode: 200,
      });
    }
    // //fetch pId
    // const pId=reqbody.pid;
    ReviewsList = await Review.find({productId:new mongoose.Types.ObjectId(pid)}).sort({ createdAt: -1 });
    // ReviewsList = await Review.find();
    // console.log(ReviewsList);
    if (ReviewsList) {
      await redis.set(
        `ReviewsList/${pid}`,
        JSON.stringify(ReviewsList),
        "EX",
        60
      );
      return NextResponse.json({
        msg: "Reviews list found",
        ReviewsList,
        statusCode: 200,
      });
    }
    return NextResponse.json({
      msg: "Failed, Reviews list not found",
      statusCode: 204,
    });
  } catch (error: any) {
    console.log("Internal server error, getreviews route", error.message);
    return NextResponse.json({
      msg: "Internal server error, getreviews route",
      error: error.message,
      statusCode: 204,
    });
  }
}
