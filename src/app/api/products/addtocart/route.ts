"use server";
import { dbconnect } from "@/helper/dbconnect";
import Cart from "@/models/CartModel";
import User from "@/models/UserModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { product, userId } = reqbody;
  const { productName, price, image } = product;

  const alreadyInCart = await Cart.findOne({
    userid: new mongoose.Types.ObjectId(userId),
    productName: productName,
  });
  // console.log(alreadyInCart);

  if (alreadyInCart) {
    return NextResponse.json({
      msg: "Product Already in Cart",
      statusCode: 204,
    });
  }
  console.log(price);
  console.log(image);
  console.log(productName);

  const newCartProduct = new Cart({
    userid: new mongoose.Types.ObjectId(String(userId)),
    productName,
    price,
    image,
  });
  const savedCart = await newCartProduct.save();
  return NextResponse.json({
    msg: "Product Added to Cart",
    statusCode: 200,
  });
}
