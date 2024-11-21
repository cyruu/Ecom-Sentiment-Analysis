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
  const reqbody = await request.json();
  const uid = reqbody.uid;
  console.log("helo", reqbody);
  try {
    const OrderList = await Order.find({
      uid: uid,
    });
    // console.log("orderlist",OrderList);

    //     let cartItemsList: any = await redis.get("cartItemsList");
    //     if (cartItemsList) {
    //       return NextResponse.json({
    //         msg: "Redis Cart items list found",
    //         cartItemsList: JSON.parse(cartItemsList),
    //         statusCode: 200,
    //       });
    //     }
    //     cartItemsList = await Cart.find({
    //       userid: new mongoose.Types.ObjectId(uid),
    //     });
    //     // cartItemsList = await Cart.find();

    //     // console.log(cartItemsList);

    if (OrderList) {
      // await redis.set("cartItemsList", JSON.stringify(cartItemsList), "EX", 60);
      return NextResponse.json({
        msg: "OrderList list found",
        OrderList,
        statusCode: 200,
      });
    }
    // return NextResponse.json({
    //   msg: "Failed,OrderList list not found",
    //   statusCode: 204,
    // });
  } catch (error: any) {
    console.log("Internal server error, OrderList route", error.message);
    return NextResponse.json({
      msg: "Internal server error, get OrderList route",
      error: error.message,
      statusCode: 204,
    });
  }
}
