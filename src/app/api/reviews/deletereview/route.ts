import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Review from "@/models/ReviewModel";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { reviewId } = reqBody;
    console.log("id to delete", reviewId);

    // delete from redis
    let cachedallReviewList: any = await redis.get("allReviewList");
    if (cachedallReviewList) {
      cachedallReviewList = JSON.parse(cachedallReviewList);
      cachedallReviewList = cachedallReviewList.filter(
        (review: any) => review._id != reviewId
      );
      await redis.set(
        "allReviewList",
        JSON.stringify(cachedallReviewList),
        "EX",
        60 * 60 * 60
      );
      console.log("deleted from redis");
    }
    const deleteReview = await Review.findByIdAndDelete(reviewId);

    if (!deleteReview) {
      return NextResponse.json({
        msg: "Review not found.",
        statusCode: 204,
      });
    }
    // also delete from ReviewsList/productId
    let cachedReviewsList: any = await redis.get(
      `ReviewsList/${deleteReview.productId}`
    );
    // assuming that review is there in the list, availabe for delte
    if (cachedReviewsList) {
      cachedReviewsList = JSON.parse(cachedReviewsList);
      cachedReviewsList = cachedReviewsList.filter(
        (review: any) => review._id != reviewId
      );
      await redis.set(
        `ReviewsList/${deleteReview.productId}`,
        JSON.stringify(cachedReviewsList),
        "EX",
        60 * 60 * 60
      );
    }
    // Successful delete
    return NextResponse.json({
      msg: "Deleted successfully.",
      deleteReview,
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
