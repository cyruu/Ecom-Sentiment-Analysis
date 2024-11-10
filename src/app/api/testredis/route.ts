"use server";

import redis from "@/helper/redis";
import { NextResponse } from "next/server";

export async function GET() {
  let productList: any = await redis.get("productList");
  if (productList) {
    console.log("found in redis", productList);
    return NextResponse.json({
      msg: "Redis data found",
      productList: JSON.parse(productList),
    });
  }
  const promise = new Promise((res, rej) => {
    setTimeout(() => {
      res({ products: "all the products" });
    }, 1000);
  });
  productList = await promise;
  await redis.set("productList", JSON.stringify(productList));
  // console.log("productList set in redis");

  return NextResponse.json({ msg: "Redis not data found", productList });
}
