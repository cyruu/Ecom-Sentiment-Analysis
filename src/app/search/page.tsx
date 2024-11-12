"use client";
import React, { useEffect, useState } from 'react'
// import searchResult from '../api/search/route'
import { useSearchParams } from 'next/navigation'
import axios from 'axios';
import { Card } from "@/index";
const Search = () => {
  const [SearchProducts, setSearchProducts] = useState([]);
  const search = useSearchParams();
  const searchQuery = search ? search.get("q"):null;
  // const encodedSearchQuery=encodeURI(searchQuery||"");
  // console.log("SEARCH PARAMS", encodedSearchQuery);
  useEffect(() => {
    getSearchProducts();
  }, []);
  async function getSearchProducts() {
    const { data: resData } = await axios.post("api/search", {
      searchQuery
    })
    setSearchProducts(resData.SearchProducts)
  };
  return (
    <div>
      <div className='flex items-center  py-10 justify-center text-3xl font-bold text-gray-800 mb-6'>
          Search
          {SearchProducts.map((product: any) => {
              return <Card key={product._id} product={product} />;
            })}
          
      </div>
    </div>
  )
}

export default Search