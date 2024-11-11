"use server";
import { dbconnect } from "@/helper/dbconnect";
import Cart from "@/models/CartModel";
import User from "@/models/UserModel";
import { NextRequest, NextResponse } from "next/server";
dbconnect();
export async function POST(request: NextRequest) {
  const reqbody = await request.json();
    console.log(reqbody);
    
    return NextResponse.json({msg:"heloo"})
  //   console.log(reqbody);
//   const ProductExists = await Cart.findOne({  });
//   if (userExists) {
//     return NextResponse.json({ msg: "user already Exists", statusCode: 204 });
//   }

//   const newCartProduct = new Cart({
//     userid: username,
//     email,
//     password: hashedPassword,
//   });
//   const savedUser = await newUser.save();
//   return NextResponse.json({
//     msg: "new user Created",
//     savedUser,
//     statusCode: 200,
//   });
}
