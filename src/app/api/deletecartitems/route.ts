import redis from "@/helper/redis";
import Cart from "@/models/CartModel";
import Order from "@/models/OrderModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { orderId } = reqbody;

  const order = await Order.findOne({
    _id: new mongoose.Types.ObjectId(String(orderId)),
  });
  const uid = order.uid;
  const isCartDeleted = await Cart.deleteMany({
    userid: new mongoose.Types.ObjectId(String(uid)),
  });
  // delete success
  if (isCartDeleted) {
    await redis.del(`cartItemsList/${uid}`);
  }
  return NextResponse.json({
    msg: "delted cart items success",
    statusCode: 200,
  });
}
