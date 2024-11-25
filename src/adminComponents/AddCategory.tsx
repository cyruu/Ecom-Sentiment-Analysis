"use client";
import React, { useEffect, useState } from "react";
import { notify, ProductForm } from "@/index";
import { Box, Button, Divider, Modal, TextField } from "@mui/material";
import axios from "axios";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { ToastContainer } from "react-toastify";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

function ChildModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Button onClick={handleOpen}>Open Child Modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 200 }}>
          <h2 id="child-modal-title">Text in a child modal</h2>
          <p id="child-modal-description">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </p>
          <Button onClick={handleClose}>Close Child Modal</Button>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

const page = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryList, setCategoryList] = useState([]);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  //getcategoriew function
  async function getCategories() {
    const { data: resData } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcategory`
    );
    console.log(resData);
    setCategoryList(resData.categoryList);
    console.log("list", categoryList);
  }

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
  useEffect(() => {
    getCategories();
  }, []);
  return (
    <div className="bg-gray-50 h-[100%] px-[50px] py-[30px]">
      {/* pull categories */}
      <div className="bg-red-300 w-[25vw] h-max ml-10">
        <p className=" ml-10 mb-1 text-2xl poppins">CATEGORIES</p>
        <Divider className=" bg-black" />

        {categoryList.map((category: any) => (
          <div
            key={category._id}
            className="flex items-center justify-between mb-2 "
          >
            <p className="poppins font-extralight text-xl  w-[85%] ">
              {category.categoryName}
            </p>
            <button
              onClick={handleOpen}
              className="w-[30px] h-[30px]  rounded-[50%] transition duration-300 ease-in-out hover:rotate-45 hover:scale-110"
            >
              <SettingsOutlinedIcon className="" sx={{ color: "black" }} />
            </button>
            <Divider className=" bg-black" />

            <Modal
              BackdropProps={{
                style: { backgroundColor: "rgba(0, 0, 0, 0.1)" }, // Red with transparency
              }}
              open={open}
              onClose={handleClose}
              aria-labelledby="parent-modal-title"
              aria-describedby="parent-modal-description"
            >
              <Box sx={{ ...style, width: 400 }}>
                <h2 id="parent-modal-title">Text in a modal</h2>
                <p id="parent-modal-description">
                  Duis mollis, est non commodo luctus, nisi erat porttitor
                  ligula.
                </p>
                <ChildModal />
              </Box>
            </Modal>
          </div>
        ))}
      </div>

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
