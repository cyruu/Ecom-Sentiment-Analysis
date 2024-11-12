"use client";
import React from 'react'
import searchResult from '../api/search/route'
import { useSearchParams } from 'next/navigation'
const Search = () => {

  const search = useSearchParams();
  const searchQuery = search ? search.get("q"):null;
  // const encodedSearchQuery=encodeURI(searchQuery||"");
  // console.log("SEARCH PARAMS", encodedSearchQuery);
  return (
    <div>
      <div className='flex items-center  py-10 justify-center text-3xl font-bold text-gray-800 mb-6'>
          Search
          {searchQuery}
      </div>
    </div>
  )
}

export default Search