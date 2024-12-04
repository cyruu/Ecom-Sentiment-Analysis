"use client";
import React, { useEffect, useState } from "react";
import { Cartitem, Cartbill, CartProductSkeleton } from "@/index";
import { useSelector } from "react-redux";
import axios from "axios";
import { Button, Divider, Skeleton } from "@mui/material";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ToastContainer } from "react-toastify";

const page = () => {
  const router = useRouter();
  const [quantityChange, setquantityChange] = useState(true);
  // const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const [cartItemUpdated, setCartItemUpdated] = useState(true);
  // console.log("cart directliy reload", loggedInUser);
  const [loading, setLoading] = useState(true);
  const [checkoutValid, setcheckoutValid] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [cartList, setcartList] = useState([]);
  const [updatedCartList, setupdatedCartList] = useState<any>([]);
  var totalPrice = 0;
  const search = useSearchParams();
  const uid = search ? search.get("uid") : null;

  async function pullCartItems() {
    // console.log(userid);
    setLoading(true);
    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcartitems`,
      {
        msg: "sending user id",
        userId: uid,
      }
    );
    // console.log("items", resData.cartItemsList);
    // console.log("msg", resData.msg);

    setcartList(resData.cartItemsList);
    setupdatedCartList(resData.cartItemsList);
    setLoading(false);
    // console.log("frontend");
  }
  // pull cart items if cart updated
  useEffect(() => {
    pullCartItems();
  }, [cartItemUpdated]);
  // check if checkout valid if quantity changes in updatedCartList
  useEffect(() => {
    // console.log("cartquantity changed", updatedCartList);
    let booleanArray: Boolean[] = [];
    updatedCartList.map((cartitem: any) => {
      // not valid quantity
      if (cartitem.stock < cartitem.quantity) {
        booleanArray.push(false);
      } else {
        booleanArray.push(true);
      }
    });
    // check for final boolean value
    let containsFalseValue = booleanArray.includes(false);
    if (containsFalseValue) {
      setcheckoutValid(false);
    } else {
      setcheckoutValid(true);
    }
  }, [updatedCartList]);
  return (
    <>
      <div className="w-4/5 mx-auto mb-24 mt-[50px] h-auto p-[10px] bg-white shadow-md font-semibold rounded-[10px]">
        <ToastContainer />
        <div>
          <p className="text-[1.8rem] font-normal ml-10 pt-[20px] poppins ">
            Shopping Cart
          </p>
          <Divider sx={{ margin: "20px" }} />
        </div>
        {loading ? (
          <>
            <div className="flex">
              <div className="flex flex-col">
                <CartProductSkeleton />
                <CartProductSkeleton />
              </div>
              <div className="summary-skeleton ml-16 ">
                <Skeleton variant="rounded" height={30} width={300} />
                <Skeleton
                  variant="rounded"
                  height={130}
                  width={300}
                  className="mt-3"
                />
                {/* <Skeleton
                  variant="rounded"
                  height={20}
                  width={300}
                  className="mt-4 mb-4"
                />
                <Skeleton
                  variant="rounded"
                  height={20}
                  width={300}
                  className="mt-4 "
                /> */}
                <Divider sx={{ margin: ".8rem 0" }} />
                <Skeleton
                  variant="rounded"
                  height={30}
                  width={300}
                  className="mt-2 "
                />
              </div>
            </div>
          </>
        ) : // items availabel in cart
        cartList.length != 0 ? (
          <div className="flex">
            <div id="items" className="w-[60%] ">
              {cartList.map((cartItem: any) => (
                <Cartitem
                  key={cartItem._id}
                  product={cartItem}
                  cartList={cartList}
                  uid={uid}
                  setcartList={setcartList}
                  setCartItemUpdated={setCartItemUpdated}
                  setquantityChange={setquantityChange} // setcartChanged={setcartChanged}
                  setupdatedCartList={setupdatedCartList} // setcartChanged={setcartChanged}
                />
              ))}
            </div>
            <div id="bill" className="w-[40%] h-[400px] ">
              <Cartbill
                items={updatedCartList}
                quantityChange={quantityChange}
                uid={uid}
                checkoutValid={checkoutValid}
              />
            </div>
          </div>
        ) : (
          // no items in cart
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
