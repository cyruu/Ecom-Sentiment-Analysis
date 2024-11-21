import React from "react";
import ContactInformation from "./ContactInformation";
import OrderSummary from "./OrderSummary";
import { useSearchParams } from "next/navigation";

const Checkout = () => {
  const query = useSearchParams();
  const uid = search ? search.get("q") : null;
  const [profileDataObject, setprofileDataObject] = useState({});
  return (
    <>
      <ContactInformation />
      <OrderSummary />
    </>
  );
};

export default Checkout;
