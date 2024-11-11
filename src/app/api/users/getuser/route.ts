import { NextRequest, NextResponse } from "next/server";
import { getTokenData } from "@/helper/getTokenData";
import jwt from "jsonwebtoken";
// import User from "@/app/model/UserModel";
import { cookies } from "next/headers";
import redis from "@/helper/redis";

//main
export async function GET(request: NextRequest) {
  try {
    // const jwtTokenData = getJwtDataFromCookieToken(request);
    // const cookieToken = request.cookies.get("loginToken");
    // const cookieToken = {

    //   username: "cyrus",
    //   email: "cyruz.mhr09@gmail.com",
    // };

    // first check jwtTokenData in redis
    const jwtTokenData = await redis.get("jwtTokenData");
    if (jwtTokenData) {
      return NextResponse.json({
        msg: "Redis User available",
        statusCode: 200,
        // cookieToken,
        jwtTokenData: JSON.parse(jwtTokenData),
      });
    }
    const cookieToken = request.cookies.get("loginToken")?.value || "";

    if (cookieToken) {
      // extract jwtTokenData from cookieToken
      const jwtTokenData = jwt.verify(cookieToken, process.env.JWT_SECRET_KEY!);
      if (jwtTokenData) {
        // add jwtTokenData to redis
        await redis.set(
          "jwtTokenData",
          JSON.stringify(jwtTokenData),
          "EX",
          60 * 60
        );
        return NextResponse.json({
          msg: "User available",
          statusCode: 200,
          // cookieToken,
          jwtTokenData,
        });
      }
    }

    return NextResponse.json({
      msg: "Not User",
      statusCode: 404,
      cookieToken: null,
    });

    //get token data
    // get email instead of _id
    // const user = getTokenData(request);

    // // userId in form of string
    // if (user) {
    //   const loggedInUser = await User.findOne(
    //     { email: user.email },
    //     { username: 1, email: 1 }
    //   );

    //   console.log("user from token and db", loggedInUser);
    //   if (loggedInUser) {
    //     return NextResponse.json({
    //       msg: "Logged in user found",
    //       loggedInUser,
    //       statusCode: 200,
    //       respUser: user,
    //     });
    //   }
    // }
    // // console.log("searched user with string id", loggedInUser);

    // return NextResponse.json({
    //   msg: "Logged in user not found",
    //   statusCode: 404,
    //   loggedInUser: null,
    //   // respUser: user,
    // });
  } catch (error: any) {
    return NextResponse.json({
      msg: "something wrong in db query (cookie)",
      statusCode: 404,
      error: error,
    });
  }
}
