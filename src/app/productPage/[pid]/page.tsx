// app/productPage/page.tsx
"use client"; // Make sure this is a client component
import { ProductReviews } from "@/index";
import ProductDescription from "@/components/ProductDescription";
import axios from "axios";
import React, { useEffect, useState } from "react";

const page = ({ params }: any) => {
  const pid = params.pid; //get id from url

  const [thisProduct, setthisProduct] = useState({});
  async function getthisProduct() {
    const { data } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/thisproduct`,
      { pid }
    );
    console.log(data);

    setthisProduct(data.thisproduct[0]);
  }
  useEffect(() => {
    getthisProduct();
  }, []);
  return (
    <div className="">
      <ProductDescription product={thisProduct} />
      <ProductReviews />
    </div>
  );
};

export default page;
