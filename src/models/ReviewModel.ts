import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Types.ObjectId,
      // ref: "Product",
    },
    userId: {
      type: mongoose.Types.ObjectId,
      // ref: "User",
    },
    sentiment: {
      type: String,
    },
    review: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Review = mongoose.model("Review", ReviewSchema);
