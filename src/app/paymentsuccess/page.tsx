"use client";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const page = () => {
  const query = useSearchParams();
  const dataQuery: any = query?.get("data");
  const [decodedData, setDecodedData] = useState<any>({});
  // initial useEffect
  useEffect(() => {
    let decodedData = atob(dataQuery);
    decodedData = JSON.parse(decodedData);
    setDecodedData(decodedData);
  }, [dataQuery]);

  return <div>{decodedData.transaction_uuid}</div>;
};

export default page;
