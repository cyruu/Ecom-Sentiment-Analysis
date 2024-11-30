import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Review from "@/models/ReviewModel";
import { NextResponse } from "next/server";
dbconnect();
export async function GET() {
  try {
    let allReviewList: any = await redis.get("allReviewList");
    // found in redis
    if (allReviewList) {
      console.log("allreviewlist found from redis");

      return NextResponse.json({
        msg: "redis allReviewList found",
        allReviewList: JSON.parse(allReviewList),
        statusCode: 200,
      });
    }
    // not found in redis
    allReviewList = await Review.find()
      .sort({ createdAt: -1 })
      .populate("productId");
    // add to redis
    await redis.set(
      "allReviewList",
      JSON.stringify(allReviewList),
      "EX",
      60 * 60 * 60
    );

    console.log("allreviewlist found from db");
    return NextResponse.json({
      msg: "db allReviewList found",
      allReviewList,
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("Internal server error at getreviews.ts route", error);

    return NextResponse.json({
      msg: "Internal server error at getreviews.ts route",
      error: error,
    });
  }
}
