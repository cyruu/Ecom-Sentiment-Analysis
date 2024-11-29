"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Cart from "@/models/CartModel";
import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import { NextResponse, NextRequest } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const uid = reqbody.userId;
  console.log(reqbody);

  try {
    let cartItemsList: any = await redis.get(`cartItemsList/${uid}`);
    console.log(cartItemsList);
    
    if (cartItemsList) {
      console.log("inside");
      
      return NextResponse.json({
        msg: "Redis Cart items list found",
        cartItemsList: JSON.parse(cartItemsList),
        statusCode: 200,
      });
    }
    cartItemsList = await Cart.find({
      userid: new mongoose.Types.ObjectId(uid),
    });
    // cartItemsList = await Cart.find();

    // console.log(cartItemsList);

    if (cartItemsList) {
      await redis.set(
        `cartItemsList/${uid}`,
        JSON.stringify(cartItemsList),
        "EX",
        60 * 60
      );
      return NextResponse.json({
        msg: "Cart Items list found",
        cartItemsList,
        statusCode: 200,
      });
    }
    return NextResponse.json({
      msg: "Failed, Cart items list not found",
      statusCode: 204,
    });
  } catch (error: any) {
    console.log("Internal server error, getCart items route", error.message);
    return NextResponse.json({
      msg: "Internal server error, get Cart items route",
      error: error.message,
      statusCode: 204,
    });
  }
}
