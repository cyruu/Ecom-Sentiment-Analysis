import React, { useEffect, useState } from "react";
import { Card } from "@/index";
import axios from "axios";
import { CardSkeleton } from "@/index";
const ProductLIstRow = () => {
  let ProductCount = [1, 2, 3, 4, 5];
  const [Products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  async function getProducts() {
    setLoading(true);
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getproducts`
    );
    // console.log(data);

    setProducts(data.ProductsList);
    setLoading(false);
  }
  useEffect(() => {
    getProducts();
  }, []);
  return (
    <div className="cardListOneRow p-5 pb-10 rounded-xl flex flex-col w-full bg-white shadow-md">
      <p className="cardListTitle text-xl mb-3 poppins font-light">Explore</p>
      <div className="cardListRow flex flex-wrap  justify-between items-center">
        {loading
          ? ProductCount.map((el) => {
              return <CardSkeleton key={el} />;
            })
          : Products.map((Product: any) => {
              return <Card key={Product._id} product={Product} />;
            })}
      </div>
    </div>
  );
};

export default ProductLIstRow;
