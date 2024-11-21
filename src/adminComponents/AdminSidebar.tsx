import Link from "next/link";
import React from "react";

const AdminSidebar = () => {
  return (
    <div>
      <Link href="addProduct" className="">
        <p>Add product</p>
      </Link>
      <Link href="editProduct">
        <p>Edit product</p>
      </Link>
      <Link href="addCategory">
        <p>Add Category</p>
      </Link>
    </div>
  );
};

export default AdminSidebar;
