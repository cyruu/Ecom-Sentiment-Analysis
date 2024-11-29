import redis from "@/helper/redis";
import Cart from "@/models/CartModel";
import Order from "@/models/OrderModel";
import Product from "@/models/ProductModel";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { orderId } = reqbody;
  //fetch data of order Id
  const order = await Order.findOne({
    _id: new mongoose.Types.ObjectId(String(orderId)),
  });
  //get the items in the order for reducing quantity
  const orderItems = order.orderitems;
  if (orderItems) {
    console.log("got order items", orderItems);
  }

  // try {
  // update quantity in the database by decresing
  await Promise.all(
    orderItems.map(async (itemEach: any) => {
      // Update the product in MongoDB
      console.log(
        "item quan",
        itemEach._id,
        itemEach.productName,
        itemEach.quantity
      );

      const updatedProduct = await Product.findOneAndUpdate(
        { productName: itemEach.productName, price: itemEach.price }, // Find the product by ID
        { $inc: { stock: -itemEach.quantity } }, // Decrease the stock
        { new: true } // Return the updated document
      );
      console.log("updated product", updatedProduct); //null

      if (updatedProduct) {
        console.log(
          "Updated stock in database for:",
          updatedProduct.productName
        );
      }

      // Update the product in Redis
      let cachedProductsList: any = await redis.get(`ProductsList`);
      cachedProductsList = JSON.parse(cachedProductsList);

      cachedProductsList = cachedProductsList.map((product: any) => {
        if (product._id == itemEach._id) {
          return { ...product, stock: updatedProduct?.stock }; // Update Redis stock
        } else {
          return product;
        }
      });

      await redis.set(`ProductsList`, JSON.stringify(cachedProductsList));
      console.log("Updated Redis product list");
    })
  );

  // } catch (error) {
  //   console.log(error);

  // }
  const uid = order.uid;
  const isCartDeleted = await Cart.deleteMany({
    userid: new mongoose.Types.ObjectId(String(uid)),
  });
  // delete success
  if (isCartDeleted) {
    await redis.del(`cartItemsList/${uid}`);
  }
  return NextResponse.json({
    msg: "delted cart items success",
    statusCode: 200,
  });
}
