import React, { useEffect, useState } from "react";
import { Card } from "@/index";
const CardListOneRow = () => {
  const [bestProducts, setbestProducts] = useState([]);
  async function getBestProducts(){
    const {data}= await axios.GET(`${process.env.N}`)
  } 
  useEffect(()=>{
    getBestProducts();
  },[]);
  return (
    <div className="cardListOneRow p-5 pb-10 rounded-xl flex flex-col w-full bg-white shadow-md">
      <p className="cardListTitle text-xl mb-3 poppins font-light">
        Best Of Products
      </p>
      <div className="cardListRow flex justify-between">
        <Card
          product={{
            name: "Watch",
            price: "1300",
            image:
              "https://i5.walmartimages.com/seo/LG-27-UltraGear-FHD-1ms-165Hz-Gaming-Monitor-with-AMD-FreeSync-Premium-Black-Stabilizer-1920-x-1080-27GQ40W-B_e4036b67-de28-4cab-b2d4-ba2a820d6c88.28d9140e64afac9f20c8c102a5e91468.jpeg",
          }}
        />
        <Card
          product={{
            name: "Attack Shark Mouse",
            price: "2800",
            image:
              "https://5.imimg.com/data5/ANDROID/Default/2022/3/NF/LI/WK/114062344/product-jpeg-500x500.jpg",
          }}
        />
        <Card
          product={{
            name: "Attack Shark Mouse",
            price: "2800",
            image:
              "https://i5.walmartimages.com/seo/GTRACING-Gaming-Chair-Office-Chair-PU-Leather-with-Footrest-Adjustable-Headrest-Orange_748a3ba9-4d1d-4bf0-a558-da116d4b736f.78801b219d158e7205b0402607c40db8.jpeg",
          }}
        />
        <Card
          product={{
            name: "Attack Shark Mouse",
            price: "2800",
            image:
              "https://yantranepal.com/wp-content/uploads/2024/03/Colors-C12i-Simple-and-Affordable-Feature-Phone-1.webp",
          }}
        />
        <Card
          product={{
            name: "Attack Shark Mouse",
            price: "2800",
            image:
              "https://s.alicdn.com/@sc04/kf/H6a77e344fb254248a3329333bc3ad4c9o.jpg_720x720q50.jpg",
          }}
        />
      </div>
    </div>
  );
};

export default CardListOneRow;
