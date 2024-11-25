import redis from "@/helper/redis";
import Order from "@/models/OrderModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { orderId } = reqbody;
  // for uid
  const order = await Order.findOne({
    _id: new mongoose.Types.ObjectId(String(orderId)),
  });
  // update status
  const updatedOrder = await Order.updateOne(
    { _id: new mongoose.Types.ObjectId(String(orderId)) }, // Find the order by ID
    { $set: { paymentStatus: "complete" } } // Update the paymentStatus field
  );
  // pull data from redis
  let cachedOrderList: any = await redis.get(`OrderList/${order.uid}`);
  cachedOrderList = JSON.parse(cachedOrderList);
  cachedOrderList = cachedOrderList.map((order: any) => {
    if (order._id == orderId) {
      return { ...order, paymentStatus: "complete" };
    } else {
      return order;
    }
  });
  await redis.set(
    `OrderList/${order.uid}`,
    JSON.stringify(cachedOrderList)
    // "EX",
    // 60
  );
  return NextResponse.json({
    msg: "payment status updated success",
    statusCode: 200,
    updatedOrder,
  });
}
