"use client";
import React, { useEffect, useState } from "react";
import { OrderSummary, ContactInformation, SummaryCart } from "@/index";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { error } from "console";

const Checkout = () => {
  const query = useSearchParams();
  const { register, handleSubmit, setValue, getValues, reset, formState } =
    useForm<any>();

  const { errors } = formState;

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
  async function submit(data: any) {
    let country = "Nepal";
    const { firstName, lastName, email, phone, address, city } = data;
    console.log(
      "checkout data",
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      country
    );
  }
  useEffect(() => {
    getProfileData();
  }, [uid]);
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
        />
      </form>
      <OrderSummary />
      {/* <SummaryCart/> */}
    </div>
  );
};

export default Checkout;
