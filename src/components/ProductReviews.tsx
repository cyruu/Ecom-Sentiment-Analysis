import React from "react";
import { SingleProductReview } from "@/index";
import { Avatar, Button, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
const ProductReviews = () => {
  return (
    <div className="bg-white shadow-lg w-[1000px] mx-auto px-10 py-5 mb-10 rounded-lg">
      <p className="mb-5 text-2xl">Reviews</p>
      {/* add a review */}
      <div className="addreview flex items-center mb-7">
        <Avatar className="mr-3" />
        <TextField
          variant="standard"
          placeholder="Add a review..."
          className="w-full"
        />
        <Button className="ml-2 px-5" variant="outlined">
          Review
        </Button>
      </div>
      <div className="reviews-container flex flex-col">
        <SingleProductReview />
        <SingleProductReview />
        <SingleProductReview />
        <SingleProductReview />
        <SingleProductReview />
      </div>
    </div>
  );
};

export default ProductReviews;
