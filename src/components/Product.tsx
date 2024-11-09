import React from "react";
import axios from "axios";
import { products } from "@/products/products";

interface Product {
  image?: string;
  name: string;
  price: string;
}
const Product: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div>
      <div className="flex items-center w-[1000px] border border-[#ddd] rounded-lg overflow-hidden shadow-md bg-white mx-auto my-5">
        <div className="flex justify-center items-center w-[450px] h-[450px] overflow-hidden">
          <img
            className="w-[90%] h-[90%] object-cover"
            src={product.image}
            alt="Product"
          />
        </div>
        <div className="p-6 flex-1">
          <h3 className="text-4xl font-bold text-[#333] m-0">{product.name}</h3>
          <p className="text-xl text-[#e67e22] font-bold my-2">
            Rs. {product.price}
          </p>
          <p className="text-lg text-[#666] my-2 mb-6">
            This is a brief description of the product.
          </p>
          <button className="inline-block py-2 px-4 bg-[#3498db] text-white border-none rounded-md cursor-pointer text-base transition-colors duration-300 hover:bg-[#2980b9]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
