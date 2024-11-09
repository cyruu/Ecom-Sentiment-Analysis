import React, { useEffect, useState } from "react";
import { Card } from "@/index";
import axios from "axios";
const CardListOneRow = () => {
  const [bestProducts, setbestProducts] = useState([]);
  async function getBestProducts() {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/getbestproducts`
    );
    console.log(data);

    setbestProducts(data.bestProductsList);
  }
  useEffect(() => {
    getBestProducts();
  }, []);
  return (
    <div className="cardListOneRow p-5 pb-10 rounded-xl flex flex-col w-full bg-white shadow-md">
      <p className="cardListTitle text-xl mb-3 poppins font-light">
        Best Of Products
      </p>
      <div className="cardListRow flex justify-between">
        {bestProducts.map((bestProduct: any) => {
          return <Card key={bestProduct._id} product={bestProduct} />;
        })}
      </div>
    </div>
  );
};

export default CardListOneRow;
