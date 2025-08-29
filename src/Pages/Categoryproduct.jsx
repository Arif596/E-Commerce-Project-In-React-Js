import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../assets/Loading4.webm";
import ProductListView from "../Components/ProductListView";
function Categoryproduct() {
  const [searchData, setSearchData] = useState([]);
  const navigate = useNavigate();
  const params = useParams();
  const category = params.category;
  console.log(category);
  const getCategoryProduct = async () => {
    const res = await axios.get(
      `https://fakestoreapi.in/api/products/category?type=${category}`
    );
    const data = res.data.products;
    setSearchData(data);
    console.log("Category Data", data);
  };
  useEffect(() => {
    getCategoryProduct();
    window.scrollTo(0, 0);
  }, [category]);
  return (
    <div>
      {searchData.length > 0 ? (
        <div className="max-w-6xl mx-auto mt-20 mb-10 px-4">
          <button
            onClick={() => navigate("/")}
            className="bg-gray-800 mb-5 text-white py-1 px-3 rounded-md cursor-pointer flex gap-1 items-center"
          >
            <IoChevronBack />
            Back
          </button>
          {searchData.map((product, index) => {
            return <ProductListView key={index} product={product} />;
          })}
        </div>
      ) : (
        <div className="flex items-center justify-center h-[400px]">
          <video muted autoPlay loop>
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
    </div>
  );
}

export default Categoryproduct;
