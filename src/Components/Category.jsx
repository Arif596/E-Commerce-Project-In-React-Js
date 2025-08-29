import React from "react";
import { GetData } from "../Context/DataContext";
import { useNavigate } from "react-router-dom";

function Category() {
  const { categoryOnlyData } = GetData();
  const navigate = useNavigate();

  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4">
        {categoryOnlyData
          ?.filter((item) => item.toLowerCase() !== "all")
          .map((item, index) => {
            return (
              <div key={index}>
                <button
                  onClick={() => navigate(`/category/${item}`)}
                  className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1"
                >
                  {item}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Category;
