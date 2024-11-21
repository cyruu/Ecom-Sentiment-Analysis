"use server";
import { dbconnect } from "@/helper/dbconnect";
import Order from "@/models/OrderModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    console.log("ram", reqbody);

    const { finalTotal, checkoutCartList } = reqbody;
    // console.log(finalTotal);
    // console.log(checkoutCartList);
    // const {
    //   uid,
    //   firstName,
    //   lastName,
    //   email,
    //   phone,
    //   address,
    //   city,
    //   country,
    //   total,
    //   orderitems,
    // } = reqbody;

    const newOrder = new Order({
      //   uid: new mongoose.Types.ObjectId(String(uid)),
      uid: "545465",
      firstName: "ram",
      lastName: "shyam",
      email: "rasmfmeksmkmfeks",
      phone: "74884",
      address: "ktm",
      city: "ktm",
      country: "ktm",
      total: finalTotal,
      //   total: 89898,
      orderitems: checkoutCartList,
      // orderitems: [],
    });
    const savedNewOrder = await newOrder.save();
    return NextResponse.json({
      msg: "New Order Added",
      //   savedNewOrder,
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
