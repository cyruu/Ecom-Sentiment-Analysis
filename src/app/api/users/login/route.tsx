"use server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { dbconnect } from "@/helper/dbconnect";
import { User } from "@/models/UserModel";
import { NextRequest, NextResponse } from "next/server";
import { STATUS_CODES } from "http";
dbconnect();
export async function POST(request: NextRequest) {
  //   console.log("connected");
  const reqBody = await request.json();
  const { username, password } = reqBody;

  const userCheck = await User.findOne({ username });
  if (!userCheck) {
    return NextResponse.json({ msg: "user not found", statusCode: 204 });
  }
  const hashedCorrect = await bcryptjs.compare(password, userCheck.password);
  if (!hashedCorrect) {
    return NextResponse.json({ msg: "password incorrect", statusCode: 204 });
  }
  const loggedInUser = {
    userId: userCheck._id,
    username: userCheck.username,
    userEmail: userCheck.email,
  };
  const token = jwt.sign(loggedInUser, process.env.JWT_SECRET_KEY!, {
    expiresIn: "1h",
  });

  const res = NextResponse.json({
    msg: "Logging In",
    statusCode: 200,
  });
  res.cookies.set("loginToken", token, {
    httpOnly: true,
    maxAge: 60 * 60,
  });
  return res;
}
