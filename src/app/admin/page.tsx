"use client";
import React, { useState } from "react";
import AddProduct from "@/adminComponents/AddProduct";
import EditProducts from "@/adminComponents/EditProducts";
import AddCategory from "@/adminComponents/AddCategory";
import AdminProductList from "@/adminComponents/AdminProductList";
import AdminDashboard from "@/adminComponents/AdminDashboard";
import AdminSidebar from "@/adminComponents/AdminSidebar";
import AdminUsers from "@/adminComponents/AdminUsers";
import AdminEditProduct from "@/adminComponents/AdminEditProduct";

const page = () => {
  const [editProduct, seteditProduct] = useState<any>({});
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
        return (
          <AdminProductList
            seteditProduct={seteditProduct}
            setActiveComponent={setActiveComponent}
          />
        );
      case "E":
        return <AdminDashboard />;
      case "F":
        return <AdminUsers />;
      case "G":
        return <AdminEditProduct editProduct={editProduct} />;
      default:
    }
  };
  return (
    <div className="flex h-[90vh] bg-red-600">
      <div className="w-[15vw] min-h-full fixed top-10 pt-5 left-0  bg-gray-300">
        <AdminSidebar setActiveComponent={setActiveComponent} />
      </div>
      <div className="w-[85vw] min-h-[100vh] h-max bg-white ml-[15vw]">
        {renderComponent()}
      </div>
    </div>
  );
};

export default page;
