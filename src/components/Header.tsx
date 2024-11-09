"use client";
import Link from "next/link";

import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Avatar, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import SideMenu from "./SideMenu";
import { useSelector } from "react-redux";
const Header = () => {
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  //required here
  function handleBurgerclick() {
    const sidebar = document.querySelector(".sidebar");
    const closeDiv = document.querySelector(".close-div");
    const body = document.querySelector("body");
    if (sidebar) {
      sidebar.classList.add("showsidebar");
    }
    if (closeDiv) {
      closeDiv.classList.remove("hidden");
      closeDiv.classList.add("flex");
    }
    body?.classList.add("overflow-hidden");
  }
  return (
    <>
      <nav className="flex h-[10vh] items-center justify-between px-[15px] py-[20px] sticky top-0 z-10 bg-white shadow-md">
        <div className=" flex items-center ">
          <Button onClick={handleBurgerclick} sx={{ color: "white" }}>
            <MenuIcon sx={{ cursor: "pointer", color: "black" }} />
          </Button>

          <a href="/" className="valofont font-medium text-[1.5rem] ml-20">
            PAC.ify
          </a>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="w-[500px] px-3 py-1 border-none outline-none"
            // value={searchQuery}
            // onChange={handleSearchChange}
          />
          <button type="submit" className="p-1 bg-gray-100 hover:bg-gray-200 ">
            <SearchIcon />
          </button>
        </div>

        <div className="w-56 flex bg-red-0 justify-start ">
          {!loggedInUser ? (
            <Link href="/login" className="flex items-center">
              <Avatar
                className="text-sm"
                sx={{ height: "1.8rem", width: "1.8rem" }}
              >
                U
              </Avatar>
              <p className="flex items-center poppins text-gray-500">
                <span className="mr-1 ml-2">User</span>
                <KeyboardArrowDownIcon sx={{ fontSize: "1.3rem" }} />
              </p>
            </Link>
          ) : (
            <Link href="/me" className="flex items-center">
              <Avatar
                className="text-sm"
                sx={{ height: "1.8rem", width: "1.8rem" }}
              >
                U
              </Avatar>
              <p className="flex items-center poppins text-gray-500">
                <span className="mr-1 ml-2">User</span>
                <KeyboardArrowDownIcon sx={{ fontSize: "1.3rem" }} />
              </p>
            </Link>
          )}
          <Link href="/cart" className="ml-8">
            <ShoppingBagOutlinedIcon sx={{ fontSize: "1.8rem" }} />
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Header;
