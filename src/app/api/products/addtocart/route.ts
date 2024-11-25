"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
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

  const newCartProduct = new Cart({
    userid: new mongoose.Types.ObjectId(String(userId)),
    productName,
    price,
    image,
  });
  const savedCart = await newCartProduct.save();

  let cachedCartItemsList: any = await redis.get(`cartItemsList/${userId}`);
  cachedCartItemsList = JSON.parse(cachedCartItemsList);
  // console.log("cached reviews",cachedReviews);
  cachedCartItemsList.push(savedCart);

  await redis.set(
    `cartItemsList/${userId}`,
    JSON.stringify(cachedCartItemsList),
    "EX",
    60
  );
  return NextResponse.json({
    msg: "Product Added to Cart",
    statusCode: 200,
  });
}
