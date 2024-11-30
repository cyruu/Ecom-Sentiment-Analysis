"use client";
import React, { useEffect, useState } from "react";
// import searchResult from '../api/search/route'
import TuneIcon from "@mui/icons-material/Tune";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import { Card, SearchPageSkeleton } from "@/index";
import {
  Box,
  Checkbox,
  Divider,
  Slider,
  FormControlLabel,
} from "@mui/material";
import AllCategoryLists from "@/components/AllCategoryLists";
import { log } from "console";
const Search = () => {
  const [SearchProducts, setSearchProducts] = useState([]);
  const [OriginalSearchProducts, setOriginalSearchProducts] = useState([]);
  const search = useSearchParams();
  const searchQuery = search ? search.get("q") : null;
  const [loading, setLoading] = useState(true);
  //filter
  const [rangeValues, setRangeValues] = useState<number[]>([0, 200000]);
  // price high to low vice versa
  const [lowHigh, setLowHigh] = useState<String | null>(null);

  const handleLowHighChage = (option: String | null) => {
    // Toggle the selected option or deselect if already selected
    setLowHigh((prev) => (prev == option ? null : option));
  };
  const handleChange = (event: Event, newValue: number | number[]) => {
    setRangeValues(newValue as number[]);
  };

  const handleInputValueChange = (inp: any) => {
    return function (e: any) {
      if (inp == "inp0") setRangeValues((prev) => [e.target.value, prev[1]]);
      else if (inp == "inp1")
        setRangeValues((prev) => [prev[0], e.target.value]);
    };
  };
  // get search products
  async function getSearchProducts() {
    setLoading(true);
    // await new Promise((res, rej) => {
    //   setTimeout(() => {
    //     res("ok");
    //   }, 1000);
    // });
    const { data: resData } = await axios.post("api/search", {
      searchQuery,
    });

    setOriginalSearchProducts(resData.SearchProducts);
    setSearchProducts(resData.SearchProducts);
    setLoading(false);
  }
  // sort product by range
  function sortProductByRange() {
    let updatedSearchProducts = OriginalSearchProducts.filter(
      (product: any) =>
        product.price >= rangeValues[0] && product.price <= rangeValues[1]
    );
    setSearchProducts(updatedSearchProducts);
    setLowHigh(null);
  }
  // sort high low
  function updateLowHighProducts() {
    let updatedSearchProducts = [...SearchProducts];
    if (lowHigh === "lowToHigh") {
      updatedSearchProducts.sort((a: any, b: any) => a.price - b.price);
    } else if (lowHigh === "highToLow") {
      updatedSearchProducts.sort((a: any, b: any) => b.price - a.price);
    }
    setSearchProducts(updatedSearchProducts);
  }
  // initial and search
  useEffect(() => {
    getSearchProducts();
    setRangeValues([0, 200000]);
  }, [searchQuery]);
  //range values
  useEffect(() => {
    let timeout = setTimeout(() => {
      sortProductByRange();
    }, 400);
    return () => {
      clearTimeout(timeout);
    };
  }, [rangeValues]);
  // high low checkbox
  useEffect(() => {
    updateLowHighProducts();
  }, [lowHigh]);
  return (
    <div className="search-page-container flex min-h-[90vh]">
      <div className="filter-menu fixed-scrollbar w-[300px] h-[90vh] bg-white fixed top-[10vh] overflow-y-auto">
        <>
          {/* filter */}
          <div className="filter-section mt-10">
            {/* menutitle */}
            <div className="side-menu-title ml-7 my-3 flex items-center">
              <TuneIcon className="mr-2" />
              <p className="text-xl font-bold ">Filter</p>
            </div>
            {/* pricerange */}
            <div className="price-range-section">
              <p className="price-text pl-7 py-3 text-md font-bold">Price</p>
              <div className="price-range flex flex-col items-center justify-center">
                <Box sx={{ width: 200 }}>
                  <Slider
                    disableSwap
                    value={rangeValues}
                    onChange={handleChange}
                    min={0}
                    max={200000}
                  />
                </Box>
                <div className="range-text mt-3  w-[80%] flex justify-around items-center">
                  <p className="text-sm">
                    Min
                    <input
                      value={rangeValues[0]}
                      onChange={handleInputValueChange("inp0")}
                      className="border border-2 border-gray-200 ml-2 rounded-md outline-none py-1 px-1 w-[60px] text-center"
                    />
                  </p>
                  <p>-</p>
                  <p className="text-sm">
                    Max
                    <input
                      value={rangeValues[1]}
                      onChange={handleInputValueChange("inp1")}
                      className="border border-2 border-gray-200 ml-2 rounded-md outline-none py-1 px-1 w-[60px] text-center"
                    />
                  </p>
                </div>
              </div>
            </div>
            {/* <p>
          searchnow {searchRangeValues[0]} - {searchRangeValues[1]}
        </p> */}
          </div>
          {/* price high to low  */}
          <div className="stock-section ml-9  mt-8">
            <FormControlLabel
              control={
                <Checkbox
                  checked={lowHigh === "highToLow"}
                  onChange={() => handleLowHighChage("highToLow")}
                />
              }
              label="High to Low"
              className="cursor-pointer"
            />
          </div>
          {/* price low to high  */}
          <div className="stock-section ml-9">
            <FormControlLabel
              control={
                <Checkbox
                  checked={lowHigh === "lowToHigh"}
                  onChange={() => handleLowHighChage("lowToHigh")}
                />
              }
              label="Low to High"
              className="cursor-pointer"
            />
          </div>{" "}
          {/* <Divider sx={{ marginBlock: "1.1rem" }} /> */}
          <Divider
            sx={{ marginBlock: "1.1rem", width: "90%", marginInline: "auto" }}
          />
          <AllCategoryLists />
        </>
      </div>
      {/* prouct cards */}
      <div className="search-container ml-[300px] min-w-[80vw]">
        {loading ? (
          <SearchPageSkeleton />
        ) : (
          <>
            <div className=" flex my-5 text-md justify-center items-center ">
              Searched items for <b className="ml-2">'{searchQuery}'</b>
            </div>
            {SearchProducts.length == 0 ? (
              <div className="w-full min-h-[60vh] flex items-center justify-center text-gray-400">
                <div className="text flex flex-col items-center">
                  <ProductionQuantityLimitsIcon sx={{ fontSize: "10rem" }} />
                  <p className="text-3xl mt-4">No Products Found</p>
                </div>
              </div>
            ) : (
              <div className="cardListRow grid mt-5 mx-10 grid-cols-4 gap-6 items-start">
                {SearchProducts.map((product: any) => {
                  return <Card key={product._id} product={product} />;
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
