"use client";
import React, { useEffect, useState } from "react";
// import searchResult from '../api/search/route'
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { Card } from "@/index";
const Search = () => {
  const [SearchProducts, setSearchProducts] = useState([]);
  const search = useSearchParams();
  const searchQuery = search ? search.get("q") : null;
  // const encodedSearchQuery=encodeURI(searchQuery||"");
  // console.log("SEARCH PARAMS", encodedSearchQuery);
  useEffect(() => {
    getSearchProducts();
  }, [searchQuery]);
  async function getSearchProducts() {
    const { data: resData } = await axios.post("api/search", {
      searchQuery,
    });
    setSearchProducts(resData.SearchProducts);
  }
  return (
    <div>
      <div className="font-bold flex my-5 text-lg justify-center items-center">
        Searched items for '{searchQuery}'
      </div>
      <div className="cardListRow grid mt-5 mx-10 grid-cols-5 gap-6 items-start">
        {SearchProducts.map((product: any) => {
          return <Card key={product._id} product={product} />;
        })}
      </div>
    </div>
  );
};

export default Search;
