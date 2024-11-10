import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

const Card = ({ product }: any) => {
  const handleClick = () => {
    // Save the product data as a string in sessionStorage
    sessionStorage.setItem("product", JSON.stringify(product));
  };
  return (
    <Link href="/productPage/">
      <div
        onClick={handleClick}
        className="w-[250px] p-3 h-max  bg-white cursor-pointer rounded-lg hover:shadow-md transition-all ease duration-300 "
      >
        {/* image container */}
        <div className="imageContainer bg-gray-200 rounded-lg  overflow-hidden w-full ">
          <img
            className="w-[200px] h-[220px] m-auto object-contain mix-blend-multiply filter "
            src={product.image}
            alt={product.productName}
          />
        </div>
        {/* product name price */}
        <div className="details mt-3 flex justify-between items-center w-full poppin text-sm">
          <p className="font-light">{product.productName}</p>
          <p className=" w-[75px] flex justify-end">Rs. {product.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
