"use client";
import React, { useEffect, useState } from "react";
import { OrderSummary, ContactInformation } from "@/index";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { error } from "console";

const Checkout = () => {
  const query = useSearchParams();
  const [loading, setloading] = useState(true);
  const [total, settotal] = useState(0);
  const [VAT, setVAT] = useState(0);
  const [finalTotal, setfinalTotal] = useState(0);
  const { register, handleSubmit, setValue, getValues, reset, formState } =
    useForm<any>();

  const { errors } = formState;

  const [checkoutCartList, setcheckoutCartList] = useState([]);
  const uid = query ? query.get("uid") : null;
  const [profileDataObject, setprofileDataObject] = useState({
    uid,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Nepal",
  });
  async function getProfileData() {
    const { data: resData } = await axios.post("/api/users/getprofiledata", {
      uid,
    });
    if (resData.statusCode == 200) {
      const { uid, firstName, lastName, email, phone, address, city } =
        resData.profileData;
      setprofileDataObject({
        uid,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        country: "Nepal",
      });
    }
  }
  // main submit function
  async function submit(data: any) {
    let country = "Nepal";
    const { firstName, lastName, email, phone, address, city } = data;
    // console.log(
    //   "checkout data",
    //   firstName,
    //   lastName,
    //   email,
    //   phone,
    //   address,
    //   city,
    //   country
    // );
    // checkoutCartList and finalTotal available here
    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/order`,
      {
        uid,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        country,
        finalTotal,
        checkoutCartList,
      }
    );
    console.log(resData.msg);
  }
  // pull cart items
  async function pullCartItems(userid: string) {
    // console.log(userid);

    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getcartitems`,
      {
        msg: "sending user id",
        userId: userid,
      }
    );
    // console.log(resData.cartItemsList);
    setcheckoutCartList(resData.cartItemsList);
    console.log(resData.msg);
  }
  useEffect(() => {
    setloading(true);
    getProfileData();
    if (uid) {
      pullCartItems(uid); // Pass userid as a parameter
    }
    setloading(false);
  }, [uid]);

  // caclulate price
  useEffect(() => {
    let subtotal = 0;
    checkoutCartList.map((eachItem: any) => {
      subtotal += eachItem.quantity * eachItem.price;
      settotal(subtotal);
    });
    let tempVAT = (13 / 100) * subtotal;
    setVAT(Math.floor(tempVAT));
    setfinalTotal(Math.floor(subtotal + tempVAT));
  }, [checkoutCartList]);
  return (
    <div className="w-[80%] mt-10 mx-auto flex">
      <form onSubmit={handleSubmit(submit)} className="w-[100%] flex">
        <ContactInformation
          // profileDataObject={profileDataObject}
          // errors={errors}
          profileDataObject={profileDataObject}
          reset={reset}
          errors={errors}
          setValue={setValue}
          register={register}
          loading={loading}
        />
      </form>
      <OrderSummary
        uid={uid}
        checkoutCartList={checkoutCartList}
        total={total}
        VAT={VAT}
        finalTotal={finalTotal}
        loading={loading}
      />
    </div>
  );
};

export default Checkout;
