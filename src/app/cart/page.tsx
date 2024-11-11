"use client";
import React, { useEffect, useState } from "react";
import { Cartitem, Cartbill } from "@/index";
import { useSelector } from "react-redux";
import axios from "axios";
import { Divider } from "@mui/material";
const page = () => {
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const userid = loggedInUser?.userId;
  // const [loading, setLoading] = useState(false);
  const [cartList, setcartList] = useState([]);
  var totalPrice = 0;
  useEffect(() => {
    if (userid) {
      pullCartItems(userid); // Pass userid as a parameter
    }
  }, [userid]);
  async function pullCartItems(userid: string) {
    // console.log(userid);

    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcartitems`,
      {
        msg: "sending user id",
        userId: userid,
      }
    );
    console.log(resData);
    setcartList(resData.cartItemsList);
    // console.log("frontend");
  }
  return (
    <>
      <div className="w-4/5 mx-auto mt-[50px] h-auto p-[10px] bg-white shadow-md font-semibold rounded-[10px]">
        <div>
          <p className="text-[1.7rem] ml-10 pt-[20px] poppins ">
            Shopping Cart
          </p>
          <Divider sx={{ margin: "20px" }} />
        </div>
        <div className="flex">
          <div id="items" className="w-[60%] ">
            {cartList.map((cartItem) => (
              <Cartitem key={cartItem} product={cartItem} />
            ))}
          </div>
          <div id="bill" className="w-[40%] h-[400px] ">
            <Cartbill />
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
