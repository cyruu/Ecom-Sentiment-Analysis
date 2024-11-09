"use client";
import React, { useState } from "react";
import { notify, ProductForm } from "@/index";
import { Button, TextField } from "@mui/material";
import axios from "axios";
import { ToastContainer } from "react-toastify";
const page = () => {
  const [categoryName, setCategoryName] = useState("");
  async function handleAddCategory(e: any) {
    e.preventDefault();
    const { data: resData } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/addcategory`,
      {
        categoryName,
      }
    );
    notify(resData.msg, resData.statusCode);
  }
  return (
    <div>
      <ProductForm />
      {/* categorey add */}
      <form onSubmit={handleAddCategory}>
        <p>Category</p>
        <TextField
          variant="outlined"
          value={categoryName}
          onChange={({ target }) => setCategoryName(target.value)}
        />
        <Button type="submit" variant="contained">
          Add category
        </Button>
      </form>
    </div>
  );
};

export default page;
