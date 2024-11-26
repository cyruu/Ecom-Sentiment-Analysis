import { Divider, Skeleton } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

const AdminUsers = () => {
  const [userList, setuserList] = useState([]);
  //fucntion get usrrs
  async function getUsers() {
    console.log("function call");

    const { data: resData } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/admin/getusers`
    );
    console.log(resData);
    setuserList(resData.userList);
  }
  useEffect(() => {
    getUsers();
  }, []);
  return (
    <div className="bg-gray-50 min-h-[100%] px-[50px] py-[60px] flex items-start ">
      {/* pull categories */}
      <div className=" w-[25vw] h-max ml-10">
        <p className=" ml-10 mb-1 text-2xl poppins">USERS</p>
        <Divider className=" bg-black" />

        {userList && userList.length > 0 ? (
          <>
            {userList.map((user: any) => (
              <div key={user._id}>
                <div className="flex items-center justify-between mb-2">
                  <p className="poppins font-extralight text-xl w-[85%]">
                    {user.username}
                  </p>
                  <p className="poppins font-extralight text-xl w-[85%]">
                    {user.email}
                  </p>
                </div>
                <Divider className="bg-gray" />
              </div>
            ))}
          </>
        ) : (
          <div>
            {/* Skeleton loader for categories */}
            {[...Array(5)].map((_, index) => (
              <>
                <div
                  key={index}
                  className="flex h-10 items-center justify-between mb-2"
                >
                  <Skeleton variant="text" width={120} height={30} />
                  <Skeleton variant="text" width={200} height={30} />
                </div>
                <Divider className="bg-gray" />
              </>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
