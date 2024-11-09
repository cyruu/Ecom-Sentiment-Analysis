"use server";
import { dbconnect } from "@/helper/dbconnect";
import Product from "@/models/ProductModel";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const { productName, categoryId, price, image, stock, description } =
      reqbody;
    const newProduct = new Product({
      productName,
      categoryId,
      price,
      image,
      stock,
      description,
    });
    const savedNewProduct = await newProduct.save();
    return NextResponse.json({
      msg: "New Product Added",
      savedNewProduct,
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("its addproduct reoute", error.message);
    return NextResponse.json({
      msg: "Internal Server Error, addproductRoute",
      error: error.message,
      statusCode: 200,
    });
  }
}
