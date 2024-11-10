import React, { useEffect, useState } from "react";
import { Card } from "@/index";
import axios from "axios";
const CardListOneRow = () => {
  const [gridProducts, setgridProducts] = useState([]);
  async function getgridProducts() {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_DOMAIN_NAME}/api/products/gridproducts`
    );
    // console.log(data);

    setgridProducts(data.gridProductsList);
  }
  useEffect(() => {
    getgridProducts();
  }, []);
  return (
    <>
      {gridProducts.map((gridProduct: any) => {
        return <Card key={gridProduct._id} product={gridProduct} />;
      })}
    </>
  );
};

export default CardListOneRow;
