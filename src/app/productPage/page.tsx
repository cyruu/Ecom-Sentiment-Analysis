"use client";
import { useRouter } from "next/router";

const ProductPage = () => {
  const router = useRouter();
  const productId = router.query.pid; // Retrieve productId from URL path

  return <div>Product ID: {productId}</div>;
};

export default ProductPage;
