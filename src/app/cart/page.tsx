"use client";
import React, { useEffect, useState } from "react";
import { Cartitem, Cartbill } from "@/index";
import { useSelector } from "react-redux";
import axios from "axios";
import { Button, Divider } from "@mui/material";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import Link from "next/link";
import { useRouter } from "next/navigation";

const page = () => {
  // const router = useRouter();
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const userid = loggedInUser?.userId;
  // const [loading, setLoading] = useState(false);
  const [cartList, setcartList] = useState([]);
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
    console.log(resData);
    setcartList(resData.cartItemsList);
    // console.log("frontend");
  }
  return (
    <>
      <div className="w-4/5 mx-auto mt-[50px] h-auto p-[10px] bg-white shadow-md font-semibold rounded-[10px]">
        <div>
          <p className="text-[1.8rem] font-normal ml-10 pt-[20px] poppins ">
            Shopping Cart
          </p>
          <Divider sx={{ margin: "20px" }} />
        </div>
        {cartList.length != 0 ? (
          <div className="flex">
            <div id="items" className="w-[60%] ">
              {cartList.map((cartItem: any) => (
                <Cartitem
                  key={cartItem._id}
                  product={cartItem}
                  // setcartChanged={setcartChanged}
                />
              ))}
            </div>
            <div id="bill" className="w-[40%] h-[400px] ">
              <Cartbill />
            </div>
          </div>
        ) : (
          <div className=" p-28 text-xl ">
            <p className="poppins text-[2rem] font-extralight">
              NO ITEMS IN CART!
            </p>
            <Link href="/">
              <Button
                variant="contained"
                type="submit"
                className="mt-7 bg-gray-500 text-white"
              >
                Add Products
                <AddShoppingCartOutlinedIcon sx={{ fontSize: "1.1rem" }} />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default page;
