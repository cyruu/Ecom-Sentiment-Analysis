import React from "react";
import AdminSidebar from "../../adminComponents/AdminSidebar";
import Card from "@/components/Card";

const page = () => {
  const cname = [Card];
  return (
    <div className="flex">
      <AdminSidebar />
      <div>{/* </> */}</div>
    </div>
  );
};

export default page;
