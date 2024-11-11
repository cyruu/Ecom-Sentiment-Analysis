"use client";
import React from "react";
import axios from "axios";
import { products } from "@/products/products";
import { useSelector } from "react-redux";
import Link from "next/link";
import { notify } from "@/helper/notify";
import { ToastContainer } from "react-toastify";

const ProductDescription = ({ product }: any) => {
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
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
    <div>
      <ToastContainer />
      <div className="flex items-center w-[1000px] border rounded-lg shadow-md bg-white mx-auto my-10">
        <div className="imageContainer bg-gray-200 rounded-lg  overflow-hidden w-[400px] m-5">
          <img
            className="w-[380px] h-[380px] m-auto object-contain mix-blend-multiply filter "
            src={product.image}
            alt={product.productName}
          />
        </div>
        <div className="p-6 flex-1 bg-red-300">
          <h3 className="text-4xl font-bold text-[#333] m-0">{product.name}</h3>
          <p className="text-xl text-[#e67e22] font-bold my-2">
            Rs. {product.price}
          </p>
          <p className="text-lg text-[#666] my-2 mb-6">{product.description}</p>
          {!loggedInUser ? (
            <Link href="/login">
              <button className="inline-block py-2 px-4 bg-[#3498db] text-white border-none rounded-md cursor-pointer text-base transition-colors duration-300 hover:bg-[#2980b9]">
                Add to Cart
              </button>
            </Link>
          ) : (
            <button
              onClick={handleCart}
              className="inline-block py-2 px-4 bg-[#3498db] text-white border-none rounded-md cursor-pointer text-base transition-colors duration-300 hover:bg-[#2980b9]"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
