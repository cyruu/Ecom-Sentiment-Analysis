"use client";
import React, { useEffect, useState } from "react";
import { notify, ProductForm } from "@/index";
import { Box, Button, Divider, Modal, TextField } from "@mui/material";
import axios from "axios";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { ToastContainer } from "react-toastify";
import { RoundedCorner } from "@mui/icons-material";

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
      <Button variant="contained" onClick={handleOpen}>
        Delete
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 300 }}>
          <h2 className="poppins font-extralight text-2xl text-center mb-5">
            Confirm Delete ?
          </h2>
          <div className="flex justify-between">
            <Button
              type="submit"
              variant="contained"
              className="bg-green-500"
              onClick={handleClose}
            >
              DELETE
            </Button>
            <Button
              variant="contained"
              className="bg-red-500"
              onClick={handleClose}
            >
              CANCEL
            </Button>
          </div>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

const page = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [addCategoryShow, setaddCategoryShow] = useState(false);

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
    setCategoryName("");
  }
  function showAdd() {
    setaddCategoryShow((prev) => !prev);
    // console.log("this is ", addCategoryShow);
  }
  useEffect(() => {
    getCategories();
  }, [categoryName]);
  return (
    <div className="bg-gray-50 min-h-[100%] px-[50px] py-[60px] flex items-start ">
      {/* pull categories */}
      <div className=" w-[25vw] h-max ml-10">
        <p className=" ml-10 mb-1 text-2xl poppins">CATEGORIES</p>
        <Divider className=" bg-black" />

        {categoryList.map((category: any) => (
          <div>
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
              <Modal
                BackdropProps={{
                  style: { backgroundColor: "rgba(0, 0, 0, 0.1)" }, // Red with transparency
                }}
                open={open}
                onClose={handleClose}
                aria-labelledby="parent-modal-title"
                aria-describedby="parent-modal-description"
              >
                <Box sx={{ ...style, width: 400, borderRadius: "20px" }}>
                  <form id="addForm" onSubmit={handleAddCategory}>
                    <TextField
                      className="w-[300px] ml-8 mt-5 mb-5 poppins font-extralight text-xl"
                      label="Category Name"
                      variant="outlined"
                      value={categoryName}
                      required
                      onChange={({ target }) => setCategoryName(target.value)}
                    />

                    <div className="flex justify-around">
                      <Button
                        type="submit"
                        variant="contained"
                        className="poppins font-extralight text-base"
                      >
                        EDIT
                      </Button>
                      <ChildModal />
                    </div>
                  </form>
                </Box>
              </Modal>
            </div>
            <Divider className=" bg-gray" />
          </div>
        ))}
        <div className="flex items-center justify-between mt-2 ml-5">
          <p
            onClick={showAdd}
            className="addButton poppins font-light text-xl  w-[85%] cursor-pointer hover:text-gray-500  "
          >
            + Add Category
          </p>
        </div>
      </div>

      {/* categorey add */}
      <form
        id="addForm"
        onSubmit={handleAddCategory}
        className={`addForm bg-green ml-32 flex-col ${
          addCategoryShow ? "flex" : "hidden"
        }`}
      >
        <p className="mb-1 text-2xl poppins">ADD CATEGORY</p>

        <TextField
          className="w-[300px] ml-8 mt-5 mb-5 poppins font-extralight text-xl"
          label="Category Name"
          variant="outlined"
          value={categoryName}
          required
          onChange={({ target }) => setCategoryName(target.value)}
        />

        <Button
          type="submit"
          variant="contained"
          className="poppins font-extralight text-base w-[200px] ml-8 "
        >
          Add category
        </Button>
      </form>
    </div>
  );
};

export default page;
