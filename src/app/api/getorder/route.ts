"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Cart from "@/models/CartModel";
import Order from "@/models/OrderModel";
import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import { NextResponse, NextRequest } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const uid = reqbody.uid;
    let OrderList: any = await redis.get(`OrderList/${uid}`);
    if (OrderList) {
      console.log("redis order found");

      return NextResponse.json({
        msg: "Redis OrderList list found",
        OrderList: JSON.parse(OrderList),
        statusCode: 200,
      });
    }
    console.log("orders from db");

    //fetch form db
    OrderList = await Order.find({
      uid: uid,
      paymentStatus: "complete",
    }).sort({ createdAt: -1 });
    if (OrderList) {
      await redis.set(
        `OrderList/${uid}`,
        JSON.stringify(OrderList)
        // "EX", 60
      );
      return NextResponse.json({
        msg: "OrderList list found",
        OrderList,
        statusCode: 200,
      });
    }
    return NextResponse.json({
      msg: "OrderList list not found",
      statusCode: 204,
    });
  } catch (error: any) {
    console.log("Internal server error, OrderList route", error.message);
    return NextResponse.json({
      msg: "Internal server error, get OrderList route",
      error: error.message,
      statusCode: 204,
    });
  }
}
