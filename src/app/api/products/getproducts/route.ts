"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Category from "@/models/CategoryModel";
import Product from "@/models/ProductModel";
import { NextResponse } from "next/server";
dbconnect();
export async function GET() {
  try {
    let ProductsList: any = await redis.get("ProductsList");
    if (ProductsList) {
      return NextResponse.json({
        msg: "Redis Category list found",
        ProductsList: JSON.parse(ProductsList),
        statusCode: 200,
      });
    }
    ProductsList = await Product.find();
    // await new Promise((res, rej) => {
    //   setTimeout(() => {
    //     res("ok");
    //   }, 5000);
    // });
    if (ProductsList) {
      await redis.set(
        "ProductsList",
        JSON.stringify(ProductsList),
        "EX",
        60 * 60
      );
      return NextResponse.json({
        msg: "Category list found",
        ProductsList,
        statusCode: 200,
      });
    }
    return NextResponse.json({
      msg: "Failed, Category list not found",
      statusCode: 204,
    });
  } catch (error: any) {
    console.log("Internal server error, getcategory route", error.message);
    return NextResponse.json({
      msg: "Internal server error, getcategory route",
      error: error.message,
      statusCode: 204,
    });
  }
}
