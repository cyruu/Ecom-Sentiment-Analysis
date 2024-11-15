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
      const { loggedInUser, userId,userName,sentimentResult,review,pId } = reqbody;
    
      // console.log(loggedInUser);
      // console.log(userId);
      // console.log(userName);
      // console.log(sentimentResult);
      // console.log(review);
      // console.log(pId); 
    
      const newProductReview = new Review({
        productId:pId.pId,
        userid: new mongoose.Types.ObjectId(String(userId)),
        userName,
        sentiment:sentimentResult,
        review,
      });
      const savedReview = await newProductReview.save();
      let cachedReviews:any= await redis.get(`ReviewsList/${pId.pId}`);
      cachedReviews=JSON.parse(cachedReviews);
      // console.log("cached reviews",cachedReviews);
      cachedReviews.push(savedReview);
      cachedReviews=cachedReviews.sort((a:any, b:any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      await redis.set(
        `ReviewsList/${pId.pId}`,
        JSON.stringify(cachedReviews),
        // "EX",
        // 60
      );
      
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
