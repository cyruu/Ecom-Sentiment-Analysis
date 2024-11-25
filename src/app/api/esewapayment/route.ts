import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const reqbody = await request.json();
  const { formData } = reqbody;
  const esewaResponse = await axios.post(
    "https://rc-epay.esewa.com.np/api/epay/main/v2/form",
    formData,
    {
      headers: { "Content-Type": "application/json" },
    }
  );
  console.log("esewa resp", esewaResponse);

  //   console.log("logggggg", formData);

  return NextResponse.json({
    msg: "Esewa payment route",
    statuscode: 200,
    formData,
  });
}
