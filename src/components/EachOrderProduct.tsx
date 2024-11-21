import React from "react";

const EachOrderProduct = ({ item }: any) => {
  return (
    <div className="h-[150px] w-[120px] bg-gray-200 rounded mr-5">
      <img
        src={item.image}
        alt={item.productName}
        className="h-[120px] w-[120px]  m-auto object-contain mix-blend-multiply"
      />
      <p>{item.productName}</p>
      <p>
        Rs. {item.price} X {item.quantity}
      </p>
    </div>
  );
};

export default EachOrderProduct;
