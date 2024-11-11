"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(req: NextRequest) {
  try {
    const reqBody = await req.json();
    const { pid } = reqBody;
    let thisproduct: any = await redis.get(`${pid}`);
    if (thisproduct) {
      return NextResponse.json({
        msg: "redis thisproduct list found",
        thisproduct: JSON.parse(thisproduct),
        statusCode: 200,
      });
    }
    thisproduct = await Product.find({
      _id: new mongoose.Types.ObjectId(String(pid)),
    });
    if (thisproduct) {
      await redis.set(`${pid}`, JSON.stringify(thisproduct));
      return NextResponse.json({
        msg: "thisproduct list found",
        thisproduct,
        statusCode: 200,
      });
    }
    return NextResponse.json({
      msg: "Failed, thisproduct list not found",
      statusCode: 204,
    });
  } catch (error: any) {
    console.log("Internal server error, thisproduct route", error.message);
    return NextResponse.json({
      msg: "Internal server error, thisproduct route",
      error: error.message,
      statusCode: 204,
    });
  }
}
