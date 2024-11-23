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
  return <div className="h-[100%] w-[100%]">this is dashbard</div>;
};

export default AdminDashboard;
