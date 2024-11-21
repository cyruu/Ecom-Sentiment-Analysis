import React, { useEffect, useState } from "react";
import { Divider, Button } from "@mui/material";
import Link from "next/link";
const Cartbill = ({ items, quantityChange, uid }: any) => {
  const [total, settotal] = useState(0);
  const [VAT, setVAT] = useState(0);
  const [finalTotal, setfinalTotal] = useState(0);

  console.log("in cartBill", items);
  useEffect(() => {
    console.log("ramis gay");

    let subtotal = 0;
    items.map((eachItem: any) => {
      subtotal += eachItem.quantity * eachItem.price;
      settotal(subtotal);
    });
    let tempVAT = (13 / 100) * subtotal;
    setVAT(Math.floor(tempVAT));
    setfinalTotal(Math.floor(subtotal + tempVAT));
  }, [items]);
  return (
    <div className=" p-[30px] w-[420px] ml-[30px] mt-[30px] rounded-xl font-light text-[0.9rem]">
      <p className="poppins font-normal mb-[15px] text-[1.1rem]">
        Order Summary
      </p>
      <div className="flex justify-between">
        <p className="poppins">Subtotal</p>
        <p className="poppins">Rs. {total}</p>
      </div>

      <div className="flex justify-between mt-4">
        <p className="poppins">VAT estimate (13%)</p>
        <p className="poppins">Rs. {VAT}</p>
      </div>
      <Divider className="my-2" />
      <div className="flex justify-between font-normal mt-4">
        <p className=" poppins text-md">Order total</p>
        <p className="poppins text-lg">Rs. {finalTotal}</p>
      </div>
      <Link href={`/checkout?uid=${uid}`}>
        <Button variant="contained" className="w-full mt-6">
          Checkout
        </Button>
      </Link>
    </div>
  );
};

export default Cartbill;
