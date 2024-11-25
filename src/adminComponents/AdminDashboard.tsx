import axios from "axios";
import React, { useEffect, useState } from "react";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    productsCount: "...",
    categoriesCount: "...",
    usersCount: "...",
    allUserReviewsCount: "...",
    total: "...",
  });
  async function getDashboardDetails() {
    const { data: reqBody } = await axios.get("api/admin/dashboarddetails");
    const {
      productsCount,
      categoriesCount,
      usersCount,
      allUserReviewsCount,
      total,
    } = reqBody;
    setDashboardData({
      productsCount,
      categoriesCount,
      usersCount,
      allUserReviewsCount,
      total, //total sales
    });
    console.log(reqBody);
  }

  useEffect(() => {
    getDashboardDetails();
  }, []);
  return (
    <div className="px-[80px] pt-[30px] pb-[90px]">
      <p className="mb-16 ml-10 text-2xl poppins">ADMIN DASHBOARD</p>
      <div className="h-[100%] w-[100%] grid grid-cols-3 gap-y-10 bg-gray-50 ">
        {/* / */}
        <div className="relative h-[130px] w-[300px] m-6 bg-white shadow-md rounded-2xl">
          <div className="absolute left-8 -top-11 bg-gray-200 h-28 w-28 rounded-lg flex items-center justify-center">
            <Inventory2OutlinedIcon
              sx={{ fontSize: "5.5rem", color: "black" }}
            />
          </div>
          <p className="absolute bottom-5 right-7 poppins font-medium text-[1.3rem]">
            Total Products
          </p>
          <p className="absolute right-7 top-5 w-20 text-xl font-light flex justify-end poppins">
            {dashboardData.productsCount}
          </p>
        </div>
        {/* // */}
        <div className="relative h-[130px] w-[300px] m-6 bg-white shadow-md rounded-2xl">
          <div className="absolute left-8 -top-11 bg-gray-200 h-28 w-28 rounded-lg flex items-center justify-center">
            <CategoryOutlinedIcon sx={{ fontSize: "5.5rem", color: "black" }} />
          </div>
          <p className="absolute bottom-5 right-7 poppins font-medium text-[1.3rem]">
            Categories
          </p>
          <p className="absolute right-7 top-5 w-20 text-xl font-light flex justify-end poppins">
            {dashboardData.categoriesCount}
          </p>
        </div>
        {/* // */}
        <div className="relative h-[130px] w-[300px] m-6 bg-white shadow-md rounded-2xl">
          <div className="absolute left-8 -top-11 bg-gray-200 h-28 w-28 rounded-lg flex items-center justify-center">
            <PeopleAltOutlinedIcon
              sx={{ fontSize: "5.5rem", color: "black" }}
            />
          </div>
          <p className="absolute bottom-5 right-7 poppins font-medium text-[1.3rem]">
            Users
          </p>
          <p className="absolute right-7 top-5 w-20 text-xl font-light flex justify-end poppins">
            {dashboardData.usersCount}
          </p>
        </div>
        {/* // */}
        <div className="relative h-[130px] w-[300px] m-6 bg-white shadow-md rounded-2xl">
          <div className="absolute left-8 -top-11 bg-gray-200 h-28 w-28 rounded-lg flex items-center justify-center">
            <RateReviewOutlinedIcon
              sx={{ fontSize: "5.5rem", color: "black" }}
            />
          </div>
          <p className="absolute bottom-5 right-7 poppins font-medium text-[1.3rem]">
            Total Reviews
          </p>
          <p className="absolute right-7 top-5 w-20 text-xl font-light flex justify-end poppins">
            {dashboardData.allUserReviewsCount}
          </p>
        </div>
        {/* // */}
        {/* / */}
        <div className="relative h-[130px] w-[300px] m-6 bg-white shadow-md rounded-2xl">
          <div className="absolute left-8 -top-11 bg-gray-200 h-28 w-28 rounded-lg flex items-center justify-center">
            <CurrencyRupeeOutlinedIcon
              sx={{ fontSize: "5.5rem", color: "black" }}
            />
          </div>
          <p className="absolute bottom-5 right-7  poppins font-medium text-[1.3rem]">
            Total Sales
          </p>
          <p className="absolute right-7 top-5 w-28 text-xl font-light  poppins">
            Rs. {dashboardData.total}
          </p>
        </div>
        {/* // */}
      </div>
    </div>
  );
};

export default AdminDashboard;
