import React from "react";
import EachOrderProduct from "./EachOrderProduct";

const EachOrder = ({ item }: any) => {
  const dateOnly = item.createdAt.split("T")[0];
  return (
    <div className="bg-gray-300 rounded h-[200px] mb-5 flex w-max">
      <div className="font-light">
        <p>FirstName : {item.firstName}</p>
        <p>LastName : {item.lastName}</p>
        <p>Email : {item.email}</p>
        <p>Ph no. : {item.phone}</p>
        <p>Address : {item.address}</p>
        <p>City : {item.city}</p>
        <p>Country : {item.country}</p>
        <p>Date : {dateOnly}</p>
      </div>
      <div className="flex">
        {item.orderitems.map((item: any) => (
          <EachOrderProduct item={item} />
        ))}
      </div>
    </div>
  );
};

export default EachOrder;
