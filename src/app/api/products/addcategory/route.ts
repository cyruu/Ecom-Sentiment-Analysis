"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Category from "@/models/CategoryModel";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const { categoryName } = reqbody;
    const newCategory = new Category({
      categoryName,
    });
    const savedNewCategory = await newCategory.save();
    
    let cachedCategoryList: any = await redis.get(`categoryList`);
    cachedCategoryList = JSON.parse(cachedCategoryList);
    // console.log("cached reviews",cachedReviews);
    cachedCategoryList.push(savedNewCategory);

    await redis.set(
      `categoryList`,
      JSON.stringify(cachedCategoryList),
      "EX",
      60
    );
    return NextResponse.json({
      msg: "New Category Added",
      savedNewCategory,
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("its add category reoute", error.message);
    return NextResponse.json({
      msg: "Internal Server Error, addCategoryRoute",
      error: error.message,
      statusCode: 200,
    });
  }
}
