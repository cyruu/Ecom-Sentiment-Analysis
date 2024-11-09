import React from "react";
import axios from "axios";

const ProductDescription = () => {
  return (
    <div>
      <div className="product-card flex items-center w-full max-w-4xl border border-gray-300 rounded-lg overflow-hidden shadow-lg bg-white my-8 mx-auto">
        <div className="product-image flex justify-center items-center w-[450px] h-[450px] overflow-hidden">
          <img
            src="https://i.pinimg.com/564x/95/7f/9d/957f9da8c04a779d9a4b6b05ef8bf40c.jpg"
            alt="Product"
            className="w-[90%] h-[90%] object-cover"
          />
        </div>
        <div className="product-info p-6 flex-1">
          <h3 className="product-name text-4xl font-bold text-gray-800 m-0">
            Hoodie
          </h3>
          <p className="product-price text-2xl text-orange-500 font-bold my-2">
            $19.99
          </p>
          <p className="product-description text-lg text-gray-600 my-2">
            This is a brief description of the product.
          </p>
          <button className="add-to-cart-btn inline-block px-5 py-2 bg-blue-500 text-white rounded cursor-pointer text-lg transition-colors duration-300 hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
