"use client";
import { Card } from '@/index';
import axios from 'axios';
import { log } from 'console';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
const Category = () => {

    // const [categoryProducts, setCategoryProducts] = useState([]);
    const [catProducts,setCatProducts]=useState([]);
    const category = useSearchParams();
    const cid = category ? category.get("cid") : null;
    const cname = category ? category.get("cname") : null;

    useEffect(() => {
        getCategoryProducts();
      }, [cid]);
      async function getCategoryProducts() {
        try {
            const { data: resData } = await axios.post("api/category", { cid });
            // console.log("API Response:", resData.CategoryProducts);
            setCatProducts(resData.CategoryProducts);
            // console.log(catProducts);
            
          } catch (error) {
            console.error("Error fetching category products:", error);
          }
        
        
    }
  return (
    <div>
        <div className="poppins font-thinner flex my-5 text-3xl justify-center items-center">
        {cname} Products
      </div>
      <div className="cardListRow grid mt-5 mx-10 grid-cols-5 gap-6 items-start">
        {catProducts.map((product: any) => {
          return <Card key={product._id} product={product} />;
        })}
      </div>
      <div className="cardListRow grid mt-5 mx-10 grid-cols-5 gap-6 items-start">
        
      </div>
    </div>
  )
}

export default Category