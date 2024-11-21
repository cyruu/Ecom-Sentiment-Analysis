"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { products } from "@/products/products";
import { useSelector } from "react-redux";
import Link from "next/link";
import { notify } from "@/helper/notify";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import { ToastContainer } from "react-toastify";
import { Button, Skeleton } from "@mui/material";
import { ProductDetailSkeleton } from "@/index";

const ProductDescription = ({ product, loading, productReviews }: any) => {
  const loggedInUser = useSelector((state: any) => state.loggedInUser);
  const [sentimentCount, setSentimentCount] = useState({
    positive: 0,
    negative: 0,
    neutral: 0,
  });
  // console.log("passed product", product._id);

  //handle favorite
  function handleFavorite(e: any) {
    notify("Added to Favorites", 200);
  }
  async function handleCart() {
    const { data: resData }: any = await axios.post(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/addtocart`,
      {
        product,
        userId: loggedInUser.userId,
      }
    );
    notify(resData.msg, resData.statusCode);
    console.log(resData);
  }
  useEffect(() => {
    const countObject = productReviews.reduce(
      (counts: any, review: any) => {
        counts[review.sentiment] = counts[review.sentiment] + 1;
        return counts;
      },
      { positive: 0, negative: 0, neutral: 0 }
    );
    setSentimentCount(countObject);
  }, [productReviews]);
  return (
    <div className="min-h-[90vh] flex flex-col items-center">
      <ToastContainer />
      {/* <ProductPageSkeleton /> */}
      <div
        style={
          {
            // background: "linear-gradient(60deg, green 25%, gray 75%, red 100%)",
          }
        }
        className="flex items-start w-full h-[550px] rounded-lg bg-white shadow-md  mx-auto my-10"
      >
        <div className="imageContainer  rounded-lg  overflow-hidden w-[400px] m-5">
          {loading ? (
            <Skeleton
              variant="rectangular"
              height={380}
              width={380}
              className="rounded-lg mt-5"
            />
          ) : (
            <img
              className="w-[380px] h-[380px] m-auto object-contain mix-blend-multiply"
              src={product.image}
              alt={product.productName}
            />
          )}
        </div>
        {loading ? (
          <ProductDetailSkeleton />
        ) : (
          <div className="detailcontainer h-[500px] p-10 pr-20 flex flex-col items-start flex-1 flex-wrap ">
            <h3 className="text-5xl dancingscript font-bold text-[#333] mt-10 mr-4 mb-4">
              {product.productName}
            </h3>

            {/* review */}

            <p className="text-sm poppins text-[#666] mt-5 mb-2 flex-1">
              {product.description}
            </p>
            <div className="tempcontainer flex">
              <p>Reviews: {productReviews.length}</p>
              <p>Positive:{sentimentCount.positive}</p>
              <p>Negative:{sentimentCount.negative}</p>
              <p>Neutral:{sentimentCount.neutral}</p>
            </div>
            {/* positive bar */}
            <div className="positive-review-section w-full flex items-center">
              <div className="gray-bg w-1/2 h-[15px] rounded-lg bg-gray-200 overflow-hidden flex">
                <div
                  className={`positive-bg h-full bg-green-400`}
                  style={{
                    width: `${
                      (sentimentCount.positive / productReviews.length) * 100
                    }%`,
                  }}
                ></div>
              </div>
              <p className="text-sm ml-2">
                {Math.floor(
                  (sentimentCount.positive / productReviews.length) * 100 || 0
                )}
                %
              </p>
            </div>
            {/* negative bar */}
            <div className="negative-review-section w-full flex items-center">
              <div className="gray-bg w-1/2 h-[15px] rounded-lg bg-gray-200 overflow-hidden flex">
                <div
                  className={`negative-bg h-full bg-red-400`}
                  style={{
                    width: `${
                      (sentimentCount.negative / productReviews.length) * 100
                    }%`,
                  }}
                ></div>
              </div>
              <p className="text-sm ml-2">
                {Math.floor(
                  (sentimentCount.negative / productReviews.length) * 100 || 0
                )}
                %
              </p>
            </div>
            {/* neutral bar */}
            <div className="neutral-review-section w-full flex items-center">
              <div className="gray-bg w-1/2 h-[15px] rounded-lg bg-gray-200 overflow-hidden flex">
                <div
                  className={`neutral-bg h-full bg-gray-400`}
                  style={{
                    width: `${
                      (sentimentCount.neutral / productReviews.length) * 100
                    }%`,
                  }}
                ></div>
              </div>
              <p className="text-sm ml-2">
                {Math.floor(
                  (sentimentCount.neutral / productReviews.length) * 100 || 0
                )}
                %
              </p>
            </div>

            {/* <div className="bg-gray-300 flex items-center justify-center font-normal text-xl  h-[50px] rounded-full w-[200px]">
              Reviews
            </div> */}

            {/* price */}
            <p className="text-xl my-2 font-medium poppins">
              Rs. {product.price}
            </p>
            <div className="buttons w-full mt-5">
              {!loggedInUser ? (
                <>
                  <Link href="/login">
                    <Button
                      variant="contained"
                      color="primary"
                      className="w-[40%] rounded-lg"
                    >
                      <ShoppingCartOutlinedIcon className="mr-2 text-md" />
                      <p className="text-lg">Add to Cart</p>
                    </Button>
                  </Link>
                </>
              ) : (
                <Button
                  onClick={handleCart}
                  variant="contained"
                  color="primary"
                  className="w-[40%] rounded-lg "
                >
                  <ShoppingCartOutlinedIcon className="mr-2 text-md" />
                  <p className="text-lg">Add to Cart</p>
                </Button>
              )}
              {/* <Button
                variant="contained"
                color="success"
                onClick={handleFavorite}
                className="w-[40%] rounded-full ml-7"
              >
                <BookmarkAddIcon className="mr-2 text-md" />
                <p className="text-lg">Add to Favorites</p>
              </Button> */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDescription;
