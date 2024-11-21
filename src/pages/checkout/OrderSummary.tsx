"use client";
import React, { useEffect, useState } from "react";
import { Card, SummaryCart } from "@/index";
import { Button, Divider } from "@mui/material";
import { useSelector } from "react-redux";
import axios from "axios";

const OrderSummary = () => {
  const [total, settotal] = useState(0);
  const [VAT, setVAT] = useState(0);
  const [finalTotal, setfinalTotal] = useState(0);
  //
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const userid = loggedInUser?.userId;
  // const [loading, setLoading] = useState(false);
  const [checkoutCartList, setcheckoutCartList] = useState([]);
  // const [cartChanged, setcartChanged] = useState(true);
  var totalPrice = 0;
  useEffect(() => {
    // router.refresh();
    if (userid) {
      pullCartItems(userid); // Pass userid as a parameter
    }
  }, []);
  async function pullCartItems(userid: string) {
    // console.log(userid);

    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcartitems`,
      {
        msg: "sending user id",
        userId: userid,
      }
    );
    console.log(resData.cartItemsList);
    setcheckoutCartList(resData.cartItemsList);
    // console.log(checkoutCartList);
    console.log(resData.msg);
  }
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
  useEffect(() => {
    let subtotal = 0;
    checkoutCartList.map((eachItem: any) => {
      subtotal += eachItem.quantity * eachItem.price;
      settotal(subtotal);
    });
    let tempVAT = (13 / 100) * subtotal;
    setVAT(tempVAT);
    setfinalTotal(subtotal + tempVAT);
  }, [checkoutCartList]);
  // console.log("frontend");
  return (
    <div className="w-[40%] ml-14 bg-white px-10 pb-10 rounded-2xl shadow-md">
      <p className="text-xl font-bold my-4 poppins">Order Summary</p>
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
        <Button variant="contained" className="w-full" onClick={addOrder}>
          Confirm Order
        </Button>
      </div>
    </div>
  );
};

export default OrderSummary;
