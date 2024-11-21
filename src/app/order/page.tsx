"use client";
import EachOrder from "@/components/EachOrder";
import axios from "axios";
import { log } from "console";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Order = () => {
  const [orderlist, setorderlist] = useState([]);

  const search = useSearchParams();
  const uid = search ? search.get("uid") : null;
  console.log(uid);
  async function getOrder() {
    const { data: resData }: any = await axios.post("api/getorder", { uid });
    console.log("sas", resData);
    console.log("hello", resData.OrderList);

    setorderlist(resData.OrderList);
  }
  useEffect(() => {
    getOrder();
  }, []);

  return (
    <div>
      {orderlist.map((eachItem) => (
        <EachOrder item={eachItem} />
      ))}
    </div>
  );
};

export default Order;
