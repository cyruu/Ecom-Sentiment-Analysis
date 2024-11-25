"use client";
import React, { useEffect, useState } from "react";
import { OrderSummary, ContactInformation, notify } from "@/index";
import { useSearchParams } from "next/navigation";
import CryptoJS from "crypto-js";

import axios from "axios";
import { v4 as uuidv4 } from "uuid";

import { useForm } from "react-hook-form";

const Checkout = () => {
  const query = useSearchParams();
  const [loading, setloading] = useState(true);
  const [total, settotal] = useState(0);
  const [VAT, setVAT] = useState(0);
  const [finalTotal, setfinalTotal] = useState(0);
  const { register, handleSubmit, setValue, getValues, reset, formState } =
    useForm<any>();

  const { errors } = formState;
  // esewa
  const [formData, setFormData] = useState<any>({
    amount: "1000",
    tax_amount: "0", // Adjust based on your tax calculation
    total_amount: "1000", // Ensure this matches the amount breakdown
    transaction_uuid: "", // Use the generated order ID as the transaction ID
    product_service_charge: "0",
    product_delivery_charge: "0",
    product_code: "EPAYTEST",
    success_url: `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/paymentsuccess`,
    failure_url: `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/paymentfailure`,
    signed_field_names: "total_amount,transaction_uuid,product_code",
    signature: "",
    secret: "8gBm/:&EnhH.1/q", // Use your secret key from eSewa
  });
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
  // generate signature
  const generateSignature = () => {
    const { total_amount, transaction_uuid, product_code, secret } = formData;
    const hash = CryptoJS.HmacSHA256(
      `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`,
      secret
    );
    const hashInBase64 = CryptoJS.enc.Base64.stringify(hash);
    console.log("hash signature: ", hashInBase64);

    setFormData((prev: any) => ({ ...prev, signature: hashInBase64 }));
  };

  // main submit function
  async function submit(data: any) {
    let country = "Nepal";
    const { firstName, lastName, email, phone, address, city } = data;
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
    // order added to database successfull
    if (resData.statusCode) {
      console.log("order placed: ", resData);
      // get order id
      const orderId = resData.savedNewOrder._id;
      setFormData((prev: any) => ({ ...prev, transaction_uuid: orderId }));
      // generate signature and update state
      generateSignature();
    }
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
  // submit form if signature changes from ""
  useEffect(() => {
    if (formData.signature) {
      // Form submission logic, now you can submit formData after signature is updated
      console.log("Form Data with Signature:", formData);

      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";
      form.target = "_blank"; // Open in a new tab

      Object.keys(formData).forEach((key) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = formData[key];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    }
  }, [formData.signature]);
  return (
    <div className="w-[80%] mt-10 mx-auto flex">
      <form
        onSubmit={handleSubmit(submit)}
        // action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
        // method="POST"
        // target="_blank"
        className="w-[100%] flex"
      >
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
