import mongoose from "mongoose";
// Define the Product Schema
const CartModel = new mongoose.Schema(
  {
    userid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      requires: true,
    },
  },
  { timestamps: true }
);

const Cart = mongoose.models.Product || mongoose.model("Product", CartModel);

export default Cart;
