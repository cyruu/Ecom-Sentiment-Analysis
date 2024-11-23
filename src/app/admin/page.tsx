"use client";
import React, { useState } from "react";
import AddProduct from "@/adminComponents/AddProduct";
import EditProducts from "@/adminComponents/EditProducts";
import AddCategory from "@/adminComponents/AddCategory";
import AdminProductList from "@/adminComponents/AdminProductList";
import AdminDashboard from "@/adminComponents/AdminDashboard";
import AdminSidebar from "@/adminComponents/AdminSidebar";

const page = () => {
  const [activeComponent, setActiveComponent] = useState("E");
  const renderComponent = () => {
    switch (activeComponent) {
      case "A":
        return <AddProduct />;
      case "B":
        return <EditProducts />;
      case "C":
        return <AddCategory />;
      case "D":
        return <AdminProductList />;
      case "E":
        return <AdminDashboard />;
      default:
    }
  };
  return (
    <div className="flex">
      <div>
        <AdminSidebar setActiveComponent={setActiveComponent} />
      </div>
      <div className="w-[80vw] h-[90vh] bg-gray-200">{renderComponent()}</div>
    </div>
  );
};

export default page;
