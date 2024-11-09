"use client";

import React, { useEffect, useState } from "react";
import { Card, removeSidebar } from "@/index";
import { useForm } from "react-hook-form";
import axios from "axios";
const page = () => {
  const [image, setImage] = useState<any>(null);
  const { register, handleSubmit, formState } = useForm();

  useEffect(() => {
    removeSidebar();
  }, []);

  const handleImageChange = (e: any) => {
    const file = e.target.files[0];
    setImage(file);
    console.log(file);
  };

  const submit = async (data: any) => {
    const formData = new FormData();

    // // Append the file
    formData.append("Image", image);

    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/test`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <input
          {...register("Image", {
            required: {
              value: true,
              message: "Image is required",
            },
          })}
          type="file"
          name="Image"
          id="fileupload"
          accept=".jpeg, .png, .jpg"
          // className="hidden"
          onChange={handleImageChange}
        />
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default page;
