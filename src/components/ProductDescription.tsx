"use client";
import React, { useState } from "react";
import axios from "axios";
import { products } from "@/products/products";
import { useSelector } from "react-redux";
import Link from "next/link";
import { notify } from "@/helper/notify";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import { ToastContainer } from "react-toastify";
import { Button, Skeleton } from "@mui/material";
import { ProductDetailSkeleton } from "@/index";
const ProductDescription = ({ product, loading }: any) => {
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  //handle favorite
  function handleFavorite(e: any) {
    notify("Added to Favorites", 200);
  }
  async function handleCart() {
    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/addtocart`,
      {
        product,
        userId: loggedInUser.userId,
      }
    );
    notify(resData.msg, resData.statusCode);
    console.log(resData);
  }

  return (
    <div className="min-h-[90vh] flex flex-col items-center">
      <ToastContainer />
      {/* <ProductPageSkeleton /> */}
      <div className="flex items-start w-full h-[550px] rounded-lg shadow-md bg-white mx-auto my-10">
        <div className="imageContainer  bg-gray-200 rounded-lg  overflow-hidden w-[400px] m-5">
          {loading ? (
            <Skeleton
              variant="rectangular"
              height={380}
              width={380}
              className="rounded-lg mt-5"
            />
          ) : (
            <img
              className="w-[380px] h-[380px] m-auto object-contain mix-blend-multiply"
              src={product.image}
              alt={product.productName}
            />
          )}
        </div>
        {loading ? (
          <ProductDetailSkeleton />
        ) : (
          <div className="detailcontainer h-[500px] p-10 pr-20 flex  flex-col items-start flex-1 flex-wrap">
            <h3 className="text-6xl dancingscript font-bold text-[#333] mt-10 mr-4 mb-4">
              {product.productName}
            </h3>

            {/* review */}

            <p className="text-xl poppins text-[#666] mt-5 mb-2 flex-1">
              {product.description}
            </p>
            <div className="review-count-bar mb-1 w-[400px] h-[5px] rounded-lg bg-gray-200 overflow-hidden flex">
              <div className="positive-bg h-full  w-[60%] bg-green-400"></div>
              <div className="positive-bg h-full  w-[40%] bg-red-400"></div>
            </div>
            <p className="text-2xl my-2 font-medium poppins">
              Rs. {product.price}
            </p>
            <div className="buttons w-full mt-5">
              {!loggedInUser ? (
                <>
                  <Link href="/login">
                    <Button
                      onClick={handleCart}
                      variant="contained"
                      color="primary"
                      className="w-[40%] rounded-full"
                    >
                      <ShoppingCartOutlinedIcon className="mr-2 text-md" />
                      <p className="text-lg">Add to Cart</p>
                    </Button>
                  </Link>
                </>
              ) : (
                <Button
                  onClick={handleCart}
                  variant="contained"
                  color="primary"
                  className="w-[40%] rounded-full "
                >
                  <ShoppingCartOutlinedIcon className="mr-2 text-md" />
                  <p className="text-lg">Add to Cart</p>
                </Button>
              )}
              <Button
                variant="contained"
                color="success"
                onClick={handleFavorite}
                className="w-[40%] rounded-full ml-7"
              >
                <BookmarkAddIcon className="mr-2 text-md" />
                <p className="text-lg">Add to Favorites</p>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDescription;
