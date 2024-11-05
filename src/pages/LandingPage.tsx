import { Button } from "@mui/material";
import React from "react";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import CartGroup from "@/images/cartgroup.png";
import Package from "@/images/package.png";
import anicart from "@/images/anicart.png";
import Image from "next/image";
const LandingPage = () => {
  return (
    <div className="whole">
      <section className="card">

      <div className="uppercard">
        <div className="left">
        <p style={{fontSize:"45px",fontWeight:"bold"}} className="discover">
          Discover the best deals!
        </p>
        <p className="landing-text2 text-lg md:text-xl">
          Uncover the joy of shopping today.
        </p>
        <Button
          variant="contained"
          sx={{
            fontSize:"15px",
            margin:"20px",
            background: "rgba(255, 255, 255, 0.9)",
            color: "black",
            padding: "10px 15px",
            fontWeight: "bold",
            borderRadius:"20px"
          }}
          className="relative z-10 start-shopping-btn w-max text-[#bea8ad] font-bold shadow-lg transition-transform transform hover:scale-105"
          disableElevation
        >
          <span className="mr-2">Start a shopping spree</span>
          <KeyboardDoubleArrowRightIcon />
        </Button>
        </div>
        <div className="right">
          <img style={{transform: "rotate(10deg)"}}  src="https://png.pngtree.com/png-vector/20240401/ourmid/pngtree-black-t-shirt-mockup-transparent-background-png-image_12256281.png" alt="" />
          <img style={{transform: "rotate(-7deg)"}}  src="https://png.pngtree.com/png-vector/20240202/ourmid/pngtree-isolated-black-hoodie-with-zipper-png-image_11591514.png" alt="" />
          {/* <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/21348573-c6ed-461c-b9a3-722cd4624864/d9uwtg8-8c9e9587-1cf1-4457-879a-67fbc68b9400.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzIxMzQ4NTczLWM2ZWQtNDYxYy1iOWEzLTcyMmNkNDYyNDg2NFwvZDl1d3RnOC04YzllOTU4Ny0xY2YxLTQ0NTctODc5YS02N2ZiYzY4Yjk0MDAucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.RkjF1ElkstzEZPxRH2nvUGvHQ8RjGZB3lI4aC20k6kg" alt="" /> */}
          <img style={{transform: "rotate(5deg)"}}  src="https://static.vecteezy.com/system/resources/previews/048/767/899/non_2x/generated-ai-blank-red-sports-pant-isolated-on-transparent-background-free-png.png" alt="" />
        </div>
      </div>
      </section>
      <section className="products">
      <h1 className="heading">
          Spark your Confidence
        </h1>
      </section>
    </div>
  );
};

export default LandingPage;
