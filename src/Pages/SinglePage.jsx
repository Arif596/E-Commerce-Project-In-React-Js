import axios from "axios";
import Loading from "../assets/Loading4.webm";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BreadCurms from "../Components/BreadCurms";
import { IoCartOutline } from "react-icons/io5";
import { UseCart } from "../Context/CartContext";

function SinglePage() {
  const params = useParams();
  const [singleProduct, setSingleProduct] = useState("");
  const { addToCart } = UseCart();
  console.log(params);
  const getSingleProduct = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.in/api/products/${params.id}`
      );
      const SingleProduct = res.data.product;
      // console.log('Full response',res)
      setSingleProduct(SingleProduct);
      console.log("single Prdocut", SingleProduct);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getSingleProduct();
  }, []);
  const originalPrice = Math.round(
    singleProduct.price + (singleProduct.price * singleProduct.discount) / 100
  );
  return (
    <>
      {singleProduct ? (
        <div className="px-4 pb-4 md:px-0 mt-20">
          <BreadCurms title={singleProduct.title} />
          <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-2 gap-10">
            {/* Product Image */}
            <div className="w-full">
              <img
                src={singleProduct.image}
                alt={singleProduct.image}
                className="rounded-2xl w-full object-cover"
              />
            </div>
            {/* Product Details */}
            <div className="flex flex-col gap-6">
              <h1 className="md:text-xl font-bold text-gray-800 text-justify">
                {singleProduct.title}
              </h1>
              <div className="text-gray-700 ">
                {singleProduct.brand?.toUpperCase()}/
                {singleProduct.category?.toUpperCase()}/{singleProduct.model}
              </div>
              <p className="text-red-600 font-bold">
                ${singleProduct.price}{" "}
                <span className="line-through ml-4 text-gray-700">
                  ${originalPrice}{" "}
                  <span className="bg-red-500 ml-5 text-white px-4 py-2 rounded-2xl">
                    {singleProduct.discount}% discount
                  </span>
                </span>
              </p>
              <p className="text-justify text-xl text-gray-500">
                {singleProduct.description}
              </p>
              {/* Quantity Section */}
              <div className="flex items-center gap-4">
                <label htmlFor="" className="text-sm font-medium text-gray-700">
                  Quantity
                </label>
                <input
                  type="number"
                  value={1}
                  min={1}
                  className="w-50 p-2 rounded-l-md  text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div className="flex gap-4 mt-4">
                <button
                  onClick={()=>addToCart(singleProduct)}
                  className="px-6  cursor-pointer flex gap-2 py-2 rounded-3xl text-lg bg-red-500"
                >
                  <IoCartOutline className="w-6 h-6" />
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[400px]">
          <video muted autoPlay loop>
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
    </>
  );
}

export default SinglePage;
