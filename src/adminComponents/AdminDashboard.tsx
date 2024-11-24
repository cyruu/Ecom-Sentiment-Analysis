import axios from "axios";
import React, { useEffect } from "react";

const AdminDashboard = () => {
  async function getDashboardDetails() {
    const { data: reqBody } = await axios.get("api/admin/dashboarddetails");
    // console.log(reqBody);
    const {
      productsCount,
      categoriesCount,
      usersCount,
      allUserReviewsCount,
      total,
    } = reqBody;
  }
  useEffect(() => {
    getDashboardDetails();
  }, []);
  return (
    <div className="h-[100%] w-[100%] grid grid-cols-4 p-[50px]">
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
      <div className="h-[150px] w-[300px] bg-gray-100 rounded-2xl">total</div>
    </div>
  );
};

export default AdminDashboard;
