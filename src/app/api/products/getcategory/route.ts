"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Category from "@/models/CategoryModel";
import { NextResponse } from "next/server";
dbconnect();
export async function GET() {
  try {
    let categoryList: any = await redis.get("categoryList");
    if (categoryList) {
      return NextResponse.json({
        msg: "Redis Category list found",
        categoryList: JSON.parse(categoryList),
        statusCode: 200,
      });
    }
    categoryList = await Category.find({});
    if (categoryList) {
      await redis.set("categoryList", JSON.stringify(categoryList), "EX", 60);
      return NextResponse.json({
        msg: "Category list found",
        categoryList,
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
