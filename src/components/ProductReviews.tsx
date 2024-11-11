"use client";
import React, { useState } from "react";
import { SingleProductReview } from "@/index";
import { Avatar, Button, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
const ProductReviews = () => {
  const [productReviews, setProductReviews] = useState([1, 2, 3, 4, 5, 6, 7]);
  const [showCount, setShowCount] = useState(3);
  return (
    <div className="bg-white shadow-md w-full mx-auto px-10 py-5 mb-10 rounded-lg">
      <p className="mb-5 text-2xl">Reviews</p>
      {/* add a review */}
      <div className="addreview flex items-center mb-7">
        <Avatar className="mr-3" />
        <TextField
          autoComplete="off"
          variant="standard"
          placeholder="Add a review..."
          className="w-full"
        />
        <Button className="ml-4 px-5" variant="contained">
          Post
          <SendIcon className="text-sm ml-2" />
        </Button>
      </div>
      <div className="reviews-container fixed-scrollbar flex flex-col max-h-[400px] overflow-y-auto">
        {productReviews.slice(0, showCount).map((el) => {
          return <SingleProductReview key={el} />;
        })}
      </div>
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
    </div>
  );
};

export default ProductReviews;
