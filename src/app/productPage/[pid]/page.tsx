// app/productPage/page.tsx
"use client"; // Make sure this is a client component
import { RelatedProducts, ProductReviews } from "@/index";
import ProductDescription from "@/components/ProductDescription";
import axios from "axios";
import React, { useEffect, useState } from "react";

const page = ({ params }: any) => {
  const pid = params.pid; //get id from url
  const [loading, setLoading] = useState(true);
  const [thisProduct, setthisProduct] = useState({});
  async function getthisProduct() {
    setLoading(true);
    const { data } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/thisproduct`,
      { pid }
    );
    console.log(data);

    setthisProduct(data.thisproduct[0]);
    setLoading(false);
  }
  useEffect(() => {
    getthisProduct();
  }, []);
  return (
    <div>
      <div className="px-40">
        <ProductDescription product={thisProduct} loading={loading} />
        <ProductReviews pId={pid} />
      </div>
      <div className="pl-28">
        <RelatedProducts />
      </div>
    </div>
  );
};

export default page;
