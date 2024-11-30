"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Review from "@/models/ReviewModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const { loggedInUser, userId, userName, sentimentResult, review, pId } =
      reqbody;

    // console.log(loggedInUser);
    // console.log(userId);
    // console.log(userName);
    // console.log(sentimentResult);
    // console.log(review);

    const newProductReview = new Review({
      productId: pId,
      userid: new mongoose.Types.ObjectId(String(userId)),
      userName,
      sentiment: sentimentResult,
      review,
    });
    const savedReview = await newProductReview.save();
    // add to reviewlist/id in redis
    let cachedReviews: any = await redis.get(`ReviewsList/${pId}`);
    cachedReviews = JSON.parse(cachedReviews);
    console.log("cached reviews", cachedReviews);
    cachedReviews.push(savedReview);
    cachedReviews = cachedReviews.sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    await redis.set(
      `ReviewsList/${pId}`,
      JSON.stringify(cachedReviews),
      "EX",
      60
    );
    // add to allreviewlist in redis
    // join productId using populate
    let cachedallReviewList: any = await redis.get("allReviewList");
    // (intial) allreviewlist not found in redis
    if (!cachedallReviewList) {
      let allReviewList = await Review.find()
        .sort({ createdAt: -1 })
        .populate("productId");

      // add to redis

      await redis.set(
        "allReviewList",
        JSON.stringify(allReviewList),
        "EX",
        60 * 60 * 60
      );
      console.log("added to newly fetched db allreviewlist in redis");
    }
    // add to existing allReviewList in redis in descending order
    else {
      let newReview = await Review.findOne({ _id: savedReview._id }).populate(
        "productId"
      );
      cachedallReviewList = JSON.parse(cachedallReviewList);

      cachedallReviewList.push(newReview);
      cachedallReviewList = cachedallReviewList.sort(
        (a: any, b: any) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      await redis.set(
        "allReviewList",
        JSON.stringify(cachedallReviewList),
        "EX",
        60 * 60 * 60
      );
      console.log("added to existing  allreviewlist in redis");
    }

    return NextResponse.json({
      msg: "Review Added",
      savedReview,
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("its addreview route", error.message);
    return NextResponse.json({
      // msg: "Internal Server Error, addReviewRoute",
      msg: "Review Added",
      error: error.message,
      statusCode: 200,
    });
  }
}
