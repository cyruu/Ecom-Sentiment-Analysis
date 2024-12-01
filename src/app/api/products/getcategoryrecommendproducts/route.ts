"use server";
import { dbconnect } from "@/helper/dbconnect";
import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { productId } = reqBody;
    // extract category if from productid
    const product = await Product.findOne({
      _id: new mongoose.Types.ObjectId(String(productId)),
    });
    // if product found
    if (product) {
      // already in new objectId form
      const categoryId = product.categoryId;
      // find products of this categoryId
      const recommendProductList = await Product.find({
        categoryId: categoryId,
        _id: { $ne: new mongoose.Types.ObjectId(String(productId)) }, // Exclude the productId
      });

      return NextResponse.json({
        msg: "recommendProductList found in db",
        recommendProductList,
        statusCode: 200,
      });
    }
    // product not found
    else {
      console.log("cannot find product of product id, ", productId);
      return NextResponse.json({
        msg: "Cannot find product of productId",
        product,
        statusCode: 204,
      });
    }
  } catch (error: any) {
    console.log(
      "Internal server error,getcategoryrecommendproducts route",
      error
    );
    return NextResponse.json({
      msg: "Internal server error, getcategoryrecommendproducts route",
      error: error,
      statusCode: 204,
    });
  }
}
