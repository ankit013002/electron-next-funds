import React from "react";
import CreditCard from "./CreditCard";

const arrowClass =
  "btn bg-transparent border-none shadow-none text-primary hover:text-primary/70";

const CreditCardCarousel = () => {
  return (
    <div className="carousel w-120">
      <div id="slide1" className="carousel-item w-full flex">
        <div className="flex w-full justify-between items-center gap-x-1">
          <a href="#slide4" className={arrowClass}>
            ❮
          </a>
          <CreditCard />
          <a href="#slide2" className={arrowClass}>
            ❯
          </a>
        </div>
      </div>
      <div id="slide2" className="carousel-item w-full flex">
        <div className="flex w-full justify-between items-center gap-x-1">
          <a href="#slide1" className={arrowClass}>
            ❮
          </a>
          <CreditCard />
          <a href="#slide3" className={arrowClass}>
            ❯
          </a>
        </div>
      </div>
      <div id="slide3" className="carousel-item w-full flex">
        <div className="flex w-full justify-between items-center gap-x-1">
          <a href="#slide2" className={arrowClass}>
            ❮
          </a>
          <CreditCard />
          <a href="#slide4" className={arrowClass}>
            ❯
          </a>
        </div>
      </div>
      <div id="slide4" className="carousel-item w-full flex">
        <div className="flex w-full justify-between items-center gap-x-1">
          <a href="#slide3" className={arrowClass}>
            ❮
          </a>
          <CreditCard />
          <a href="#slide1" className={arrowClass}>
            ❯
          </a>
        </div>
      </div>
    </div>
  );
};

export default CreditCardCarousel;
