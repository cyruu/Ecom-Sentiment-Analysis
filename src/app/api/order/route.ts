"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Order from "@/models/OrderModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const {
      uid,
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      country,
      finalTotal,
      checkoutCartList,
    } = reqbody;
    const newOrder = new Order({
      //   uid: new mongoose.Types.ObjectId(String(uid)),
      uid,
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      country,
      total: finalTotal,
      orderitems: checkoutCartList,
    });
    const savedNewOrder = await newOrder.save();
    //sort and add in redis
    let cachedOrderList: any = await redis.get(`OrderList/${uid}`);
    cachedOrderList = JSON.parse(cachedOrderList);
    // console.log("cached reviews",cachedOrderList);
    cachedOrderList.push(savedNewOrder);
    cachedOrderList = cachedOrderList.sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    await redis.set(
      `OrderList/${uid}`,
      JSON.stringify(cachedOrderList)
      // "EX",
      // 60
    );

    return NextResponse.json({
      msg: "New Order Added",
      savedNewOrder,
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("its order route", error.message);
    return NextResponse.json({
      msg: "Internal Server Error, orderRoute",
      error: error.message,
      statusCode: 200,
    });
  }
}
