import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
interface Product {
  image?: string;
  name: string;
  price: string;
}

const Card: React.FC<{ product: Product }> = ({ product }) => {
  const handleClick = () => {
    // Save the product data as a string in sessionStorage
    sessionStorage.setItem("product", JSON.stringify(product));
  };
  return (
    <Link href="/productPage">
      <div
        onClick={handleClick}
        className="w-[250px] p-3 h-max  bg-white cursor-pointer rounded-lg hover:shadow-md transition-all ease duration-300"
      >
        {/* image container */}
        <div className="imageContainer bg-gray-200 rounded-lg overflow-hidden w-full">
          <img
            className="w-full m-auto object-contain  mix-blend-multiply"
            src={product.image}
            alt={product.name}
          />
        </div>
        {/* product name price */}
        <div className="details mt-3 flex justify-between items-center w-full poppin text-sm">
          <p className="font-light">{product.name}</p>
          <p className="">Rs. {product.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
