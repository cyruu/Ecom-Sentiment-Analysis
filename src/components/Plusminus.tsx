"use client";
import React, { useState } from "react";

const Plusminus = ({ quan }: { quan: any }) => {
  const [quantity, setQuantity] = useState(quan);

  const increaseQuantity = () => {
    if (quantity != 10) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    setQuantity(Math.max(quantity - 1, 1));
  };
  return (
    <div className="flex items-center space-x-2 bg-gray-50 border hover:bg-gray-100  rounded ">
      <button
        onClick={decreaseQuantity}
        className="hover:bg-gray-200 text-gray-500 rounded px-3 py-1"
      >
        -
      </button>
      <span className="text-l text-gray-600 poppins">{quantity}</span>
      <button
        onClick={increaseQuantity}
        className="hover:bg-gray-200 text-gray-500 rounded px-3 py-1"
      >
        +
      </button>
    </div>
  );
};

export default Plusminus;
