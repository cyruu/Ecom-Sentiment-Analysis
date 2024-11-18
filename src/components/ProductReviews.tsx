"use client";
import React, { useEffect, useRef, useState } from "react";
import { notify, SingleProductReview, ReviewSkeleton } from "@/index";
import { Avatar, Button, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import axios from "axios";
import LoadingButton from "@mui/lab/LoadingButton";
import RateReviewIcon from "@mui/icons-material/RateReview";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

const ProductReviews = ({
  productReviews,
  loading,
  pId,
  setReviewUpdated,
}: any) => {
  const [showCount, setShowCount] = useState(3);
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const userid = loggedInUser?.userId;
  const [postingLoading, setPostingLoading] = useState(false);
  // react hook form
  const { register, handleSubmit, formState, reset } = useForm<any>();
  const { errors } = formState;
  //funciton
  async function handlePostReview(review: String) {
    // const router = useRouter();
    // console.log("review is ", review);
    const { data: resData } = await axios.post(
      "http://localhost:8001/calcsentiment",
      {
        sentence: review,
      }
    );
    const sentimentResult = resData.sentiment;
    // console.log(sentimentResult);
    // console.log(loggedInUser);

    //api to add review
    const { data: reviewData } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/addreview`,
      {
        sentimentResult,
        loggedInUser,
        userId: loggedInUser.userId,
        userName: loggedInUser.username,
        review,
        pId,
      }
    );
    setReviewUpdated((prev: any) => !prev);

    // notify(reviewData.msg, reviewData.statusCode);
    // router.push("/");
  }

  //submit function
  async function submit(data: any) {
    setPostingLoading(true);
    const { review } = data;
    // console.log(review);

    await handlePostReview(review);
    reset();
    setPostingLoading(false);
  }

  return (
    <div className="bg-white shadow-md w-full mx-auto px-10 py-5 mb-10 rounded-lg">
      <p className="mb-5 text-2xl">
        Reviews
        <span className="text-md">
          {"("}
          {productReviews.length}
          {")"}
        </span>
      </p>
      {/* add a review */}
      <form
        className="addreview flex items-center mb-7"
        onSubmit={handleSubmit(submit)}
      >
        <Avatar className="mr-3">
          {loggedInUser ? loggedInUser.username[0].toUpperCase() : ""}
        </Avatar>
        <div className="flex-1">
          <TextField
            autoComplete="off"
            variant="standard"
            placeholder="Add a review..."
            className="w-full"
            {...register("review", {
              required: {
                value: true,
                message: "* Cannot be Empty",
              },
            })} //
          />
          <p className="mr-auto text-xs m-0 text-red-700 mt-1">
            {errors.review && String(errors.review.message)}
          </p>
        </div>
        {loggedInUser ? (
          postingLoading ? (
            <LoadingButton
              className="ml-4 px-5"
              variant="contained"
              disabled
              loading={postingLoading}
              loadingPosition="end"
            >
              <span className="mr-5">Posting</span>
            </LoadingButton>
          ) : (
            <Button className="ml-4 px-5" variant="contained" type="submit">
              Post
              <SendIcon className="text-sm ml-2" />
            </Button>
          )
        ) : (
          <Link href="/login">
            <Button className="ml-4 px-5" variant="contained">
              Post
              <SendIcon className="text-sm ml-2" />
            </Button>
          </Link>
        )}
      </form>
      {loading ? (
        <>
          <ReviewSkeleton />
          <ReviewSkeleton />
          <ReviewSkeleton />
        </>
      ) : productReviews.length == 0 ? (
        <p className="text-gray-500 ml-12">
          <RateReviewIcon className="mr-2 text-gray-400" />
          Be the first person to review this product.
        </p>
      ) : (
        ""
      )}
      <div className="reviews-container fixed-scrollbar flex flex-col overflow-y-auto">
        {productReviews.slice(0, showCount).map((review: any) => {
          return <SingleProductReview key={review._id} reviewEach={review} />;
        })}
      </div>
      {productReviews.length < 4 ? (
        //dont show more button
        ""
      ) : (
        <div className="buttons mt-5 w-full flex items-center justify-center">
          {/* buttons */}
          {showCount >= productReviews.length ? (
            <Button
              onClick={() => setShowCount(3)}
              className="w-max text-gray-500"
            >
              <KeyboardArrowUpOutlinedIcon className="text-md" />
              <p>Show Less</p>
            </Button>
          ) : (
            <Button
              onClick={() => setShowCount((prev) => prev + 3)}
              className="w-max text-gray-500"
            >
              <KeyboardArrowDownOutlinedIcon className="text-md" />
              <p>Show More</p>
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductReviews;
