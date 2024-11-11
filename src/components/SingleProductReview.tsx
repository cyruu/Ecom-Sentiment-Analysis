import { Avatar } from "@mui/material";
import React from "react";

const SingleProductReview = () => {
  return (
    <div className="mb-5">
      <div className="avatar-name flex items-center ">
        <Avatar className="h-[30px] w-[30px] mr-3" />
        <p className="mr-1 text-sm font-bold">User</p>
        <p className="text-xs text-gray-500">at 2024/11/11</p>
        <span className="h-[10px] w-[10px] rounded-full bg-green-400 ml-2"></span>
      </div>
      <div className="review-content ml-10 text-sm text-gray-500">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit,
        tempora!
      </div>
    </div>
  );
};

export default SingleProductReview;
