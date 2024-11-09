"use client";
import { useEffect, useState } from "react";
import { Product } from "@/index";

const ProductPage = () => {
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    // Retrieve product data from sessionStorage
    const productData = sessionStorage.getItem("product");
    if (productData) {
      setProduct(JSON.parse(productData)); // Parse it back to an object
    }
  }, []);

  if (!product) return <p>Loading...</p>; // Render loading state until data is available

  return (
    <div>
      <Product product={product} />
    </div>
  );
};

export default ProductPage;
