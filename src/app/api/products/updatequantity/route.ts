"use server";
import Cartitem from "@/components/Cartitem";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Cart from "@/models/CartModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  console.log(reqbody);
  const { cartId, uid, quantity } = reqbody;

  const InCart = await Cart.findOne({
    _id: new mongoose.Types.ObjectId(String(cartId)),
  });

  if (!InCart) {
    return NextResponse.json({
      msg: "Error updating quantity",
      statusCode: 204,
    });
  }

  InCart.quantity = quantity;
  const savedCart = await InCart.save();

  let cartItemsList: any = await redis.get(`cartItemsList/${uid}`);
  cartItemsList = JSON.parse(cartItemsList);
  const updatedCartItemList = cartItemsList.map((cartItem: any) => {
    if (cartItem._id !== cartId) {
      return cartItem;
    } else {
      const updatedCartItem = { ...cartItem, quantity: quantity };
      return updatedCartItem;
    }
  });
  await redis.set(
    `cartItemsList/${uid}`,
    JSON.stringify(updatedCartItemList),
    "EX",
    60
  );
  return NextResponse.json({
    msg: "Quantity Updated in Cart",
    statusCode: 200,
  });
}
