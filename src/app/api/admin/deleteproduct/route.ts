"use server";
import { dbconnect } from "@/helper/dbconnect";
import redis from "@/helper/redis";
import Category from "@/models/CategoryModel";
import Product from "@/models/ProductModel";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const { _id } = reqbody;
    console.log("req", reqbody);
    console.log("Product ID:", _id); // Log the ID to verify it's correct

    // Check if the ID is provided and valid

    const deleteProduct = await Product.deleteOne({ _id });

    if (deleteProduct) {
      console.log("inside");
      await redis.del("bestProductsList");
      await redis.del("productList");
      await redis.del("ProductsList");
      await redis.del(`${String(_id)}`);
      // --------------- remaining cart remove
      // delete all cartitems
      const keys = await redis.keys("cartItemsList/*");
      if (keys.length > 0) {
        await redis.del(...keys);
        console.log(` editproductroute deleted ${keys.length} keys from redis`);
      } else {
        console.log("editproductroute redis keys not found");
      }
      await redis.del(`${_id}`);

      return NextResponse.json({
        msg: `Product Deleted`,
        deleteProduct,
        statusCode: 200,
      });
    }
  } catch (error: any) {
    console.log("its delete product reoute", error.message);
    return NextResponse.json({
      msg: "Internal Server Error, del product Route",
      error: error.message,
      statusCode: 404,
    });
  }
}
