import mongoose from "mongoose";
import ProductModel from "./ProductModel";

// Define the Product Schema
const CartModel = new mongoose.Schema(
  {
    userid:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        requires:true,
    },
    cartProducts: [
      {
        cartProduct:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product", // This links to the Review model
      },
      quantity:{
        type:Number,
        default:1,
      }
      }
      
    ],
    //  items: [ProductModel],
    totalPrice: {
        type: Number,
        required: true,
        default: 0
    },
   
    
},
{ timestamps: true }
);

const Cart =
  mongoose.models.Product || mongoose.model("Product", CartModel);

export default Cart;
