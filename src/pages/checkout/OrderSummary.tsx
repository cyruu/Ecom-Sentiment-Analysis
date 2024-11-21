"use client";
import React, { useEffect, useState } from "react";
import { Card, SummaryCart } from "@/index";
import { Button, Divider } from "@mui/material";
import { useSelector } from "react-redux";
import axios from "axios";

const OrderSummary = ({
  uid,
  checkoutCartList,
  total,
  VAT,
  finalTotal,
}: any) => {
  var totalPrice = 0;

  //addorder funciton
  async function addOrder() {
    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/order`,
      {
        finalTotal,
        checkoutCartList,
        msg: "sending order details",
      }
    );
    console.log(resData.msg);
  }

  // console.log("frontend");
  return (
    <div className="w-[40%] h-max ml-14 bg-white px-10 pb-10 rounded-2xl shadow-md">
      <p className="text-xl my-4 poppins mb-7">Order Summary</p>
      <div className="products-price">
        <div className="orderproducts">
          {checkoutCartList.map((eachProduct: any) => (
            <SummaryCart key={eachProduct._id} product={eachProduct} />
          ))}
        </div>
        <div className="pricing w-[95%] " style={{ fontSize: ".85rem" }}>
          <div className="subtotal mb-3 w-full flex justify-between poppins">
            <p>Subtotal</p>
            <p className="">Rs. {total}</p>
          </div>

          <div className="Shipping mb-3 w-full flex justify-between poppins">
            <p>VAT estimate (13%)</p>
            <p className="">Rs. {VAT}</p>
          </div>
          <Divider sx={{ marginBlock: "1rem" }} />
          <div
            style={{ fontSize: "1rem" }}
            className="total mb-3 w-full flex justify-between"
          >
            <p className="font-bold ">Order Total</p>
            <p className="font-bold">Rs. {finalTotal}</p>
          </div>
        </div>
        <Divider sx={{ marginBlock: "1rem" }} />
      </div>
    </div>
  );
};

export default OrderSummary;
