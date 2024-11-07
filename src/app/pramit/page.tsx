"use client";
import React, { useEffect } from "react";
import { removeSidebar, Product } from "@/index";
import AdminProduct from "@/components/ProductForm";
import ProductForm from "@/components/ProductForm";
const page = () => {
  useEffect(() => {
    removeSidebar();
  }, []);
  return (
    <div>
      <Product />
      <ProductForm/>
    </div>
  );
};

export default page;
