// import { Button } from "@mui/material";

import { Button } from "@mui/material";
import React from "react";

const AdminSidebar = ({ setActiveComponent }: any) => {
  return (
    <div className="h-[90vh] w-[50vw] flex flex-col bg-gray-300">
      <Button onClick={() => setActiveComponent("E")}>
        <p>Admin Dashboard</p>
      </Button>
      <Button href="https://test-pay.khalti.com/?pidx=JQT6WRZe9cbpzowYBgQGha">
        pay
      </Button>
      <Button onClick={() => setActiveComponent("A")}>
        <p>Add product</p>
      </Button>
      <Button onClick={() => setActiveComponent("B")}>
        <p>Edit product</p>
      </Button>
      <Button onClick={() => setActiveComponent("C")}>
        <p>Add Category</p>
      </Button>
      <Button onClick={() => setActiveComponent("D")}>
        <p>Products</p>
      </Button>
    </div>
  );
};

export default AdminSidebar;
