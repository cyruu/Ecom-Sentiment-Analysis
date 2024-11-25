"use client";
import React, { useEffect, useState } from "react";
import { notify, ProductForm } from "@/index";
import { Box, Button, Divider, Modal, TextField } from "@mui/material";
import axios from "axios";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { ToastContainer } from "react-toastify";
import { CastForEducation, RoundedCorner } from "@mui/icons-material";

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

function ChildModal({ id, setReloadCategories }: any) {
  const [open, setOpen] = React.useState(false);
  const _id = id;
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  async function handleDeleteCategory(e: any) {
    console.log("delete function called");

    const { data: resData } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/admin/deletecategory`,
      {
        _id,
      }
    );
    notify(resData.msg, resData.statusCode);
    if (resData.statusCode === 200) {
      setReloadCategories((prev: any) => !prev); // Trigger category reload after successful edit
      handleClose();
    }
  }
  return (
    <React.Fragment>
      <Button variant="contained" onClick={handleOpen} className="bg-red-500">
        Delete
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 300, borderRadius: "20px" }}>
          <h2 className="poppins font-extralight text-2xl text-center mb-5">
            Confirm Delete ?
          </h2>
          <div className="flex justify-between">
            <Button
              type="submit"
              variant="contained"
              className="bg-green-500"
              onClick={handleDeleteCategory}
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
function ChildModal2({ id, categoryName, setReloadCategories }: any) {
  const [open, setOpen] = React.useState(false);
  const [EditcategoryName, setEditCategoryName] = React.useState(categoryName);
  const _id = id;

  const handleOpen = () => {
    setEditCategoryName(categoryName);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  async function handleEditCategory(e: any) {
    e.preventDefault();

    const { data: resData } = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/admin/editcategory`,
      {
        EditcategoryName,
        _id,
      }
    );
    notify(resData.msg, resData.statusCode);
    if (resData.statusCode === 200) {
      setReloadCategories((prev: any) => !prev); // Trigger category reload after successful edit
      handleClose();
    }
  }

  return (
    <React.Fragment>
      <Button
        onClick={handleOpen}
        variant="contained"
        className="poppins font-extralight text-base"
      >
        EDIT
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 400, borderRadius: "20px" }}>
          <form id="addForm" onSubmit={(e) => handleEditCategory(e)}>
            <TextField
              className="w-[300px] ml-8 mt-5 mb-5 poppins font-extralight text-xl"
              label="Category Name"
              variant="outlined"
              value={EditcategoryName}
              required
              onChange={({ target }) => setEditCategoryName(target.value)}
            />
            <div className="flex justify-around">
              <Button
                type="submit"
                variant="contained"
                className="poppins font-extralight text-base"
              >
                SAVE EDIT
              </Button>
              <Button
                variant="contained"
                className="bg-red-500"
                onClick={handleClose}
              >
                CANCEL
              </Button>
            </div>
          </form>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

const page = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [reloadCategories, setReloadCategories] = useState(false); // State to trigger category reload

  const [addCategoryShow, setaddCategoryShow] = useState(false);
  const [openModals, setOpenModals] = useState<{ [key: string]: boolean }>({});

  const [open, setOpen] = React.useState(false);
  // Function to handle opening a specific modal
  const handleOpen = (id: any, categoryName: string) => {
    setOpenModals((prev) => ({ ...prev, [id]: true }));
  };

  // Function to handle closing a specific modal
  const handleClose = (id: any) => {
    setOpenModals((prev) => ({ ...prev, [id]: false }));
  };
  //getcategoriew function
  async function getCategories() {
    const { data: resData } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcategory`
    );
    console.log(resData);
    setCategoryList(resData.categoryList);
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
  }, [categoryName, reloadCategories]);
  return (
    <div className="bg-gray-50 min-h-[100%] px-[50px] py-[60px] flex items-start ">
      {/* pull categories */}
      <div className=" w-[25vw] h-max ml-10">
        <p className=" ml-10 mb-1 text-2xl poppins">CATEGORIES</p>
        <Divider className=" bg-black" />

        {categoryList.map((category: any) => (
          <div key={category._id}>
            <div className="flex items-center justify-between mb-2">
              <p className="poppins font-extralight text-xl w-[85%]">
                {category.categoryName}
              </p>
              <button
                onClick={() => handleOpen(category._id, category.categoryName)}
                className="w-[30px] h-[30px] rounded-[50%] transition duration-300 ease-in-out hover:rotate-45 hover:scale-110"
              >
                <SettingsOutlinedIcon sx={{ color: "black" }} />
              </button>
              <Modal
                BackdropProps={{
                  style: { backgroundColor: "rgba(0, 0, 0, 0.4)" },
                }}
                open={!!openModals?.[category._id]}
                onClose={() => handleClose(category._id)}
                aria-labelledby="parent-modal-title"
                aria-describedby="parent-modal-description"
              >
                <Box sx={{ ...style, width: 400, borderRadius: "20px" }}>
                  <TextField
                    className="w-[300px] ml-8 mt-5 mb-5 poppins font-extralight text-xl"
                    label="Category Name"
                    variant="outlined"
                    value={category.categoryName}
                    InputProps={{
                      readOnly: true, // Set this to make the TextField readonly
                    }}
                  />
                  <div className="flex justify-around">
                    <ChildModal2
                      id={category._id}
                      categoryName={category.categoryName}
                      setReloadCategories={setReloadCategories}
                    />
                    <ChildModal
                      id={category._id}
                      setReloadCategories={setReloadCategories}
                    />
                  </div>
                </Box>
              </Modal>
            </div>
            <Divider className="bg-gray" />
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
