import React, { useContext, useEffect } from "react";
import { DataContext, GetData } from "../Context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { SampleNextArrow, SamplePrevArrow } from "./CustomArrows";
import Category from "./Category";

function Curosel() {
  const { data, fetchAllProduct } = GetData();
  console.log(data);
  useEffect(() => {
    fetchAllProduct();
  }, []);

  //    Slider In React Js
  var settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };
  return (
    <div>
      <Slider {...settings}>
        {data?.slice(0, 7)?.map((item, index) => {
          return (
            <div
              key={index}
              className="bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10"
            >
              <div className="flex flex-col md:flex-row gap-10 justify-center h-[660px] items-center px-4">
                <div className="md:space-y-6 space-y-3">
                  <h3 className="text-red-500  font-semibold font-sans text-xl">
                    Powering Your World with the Best in Electronics
                  </h3>
                  <h1 className="md:text-4xl text-xl font-bold uppercase line-clamp-2 md:line-clamp-3 md:w-[500px] text-white">
                    {item.title}
                  </h1>
                  <p className="md:w-[500px] line-clamp-3 text-gray-400 pr-7">
                    {item.description}
                  </p>
                  <button className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-2 py-3 cursor-pointer mt-2 rounded-md ">
                    Shop Now
                  </button>
                </div>
                <div>
                  <img
                    className="w-[400px] rounded-full  hover:scale-105 transition-all shadow-2xl shadow-red-400"
                    src={item.image}
                    alt={item.title}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
      <Category />
    </div>
  );
}

export default Curosel;
