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
    <div className="flex h-[90vh] bg-red-600">
      <div className="w-[15vw] h-[100vh] bg-gray-300">
        <AdminSidebar setActiveComponent={setActiveComponent} />
      </div>
      <div className="w-[85vw] h-[90vh] bg-white">{renderComponent()}</div>
    </div>
  );
};

export default page;
