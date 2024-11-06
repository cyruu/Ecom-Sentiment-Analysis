"use client";
import React, { useEffect } from "react";
import { removeSidebar, Product } from "@/index";
import AdminProduct from "@/components/AdminProduct";
const page = () => {
  useEffect(() => {
    removeSidebar();
  }, []);
  return (
    <div>
      <Product />
      <AdminProduct/>
    </div>
  );
};

export default page;
