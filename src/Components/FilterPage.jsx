import React from "react";
import { GetData } from "../Context/DataContext";

function FilterPage({
  search,
  setSearch,
  category,
  brand,
  priceRange,
  setPriceRange,
  handleCategory,
  handleBrand,
  restFiltered
}) {
  const { categoryOnlyData, brandOnlyData } = GetData();
  return (
    <div className="bg-gray-100 mt-10 p-4 rounded-md h-max">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white p-2 rounded-md border-gray-400 border-2"
      />
      {/* Catorgy section */}
      <h1 className="mt-5 font-semibold text-xl">Category</h1>
      <div className="flex flex-col gap-2 mt-3">
        {categoryOnlyData?.map((item, index) => {
          return (
            <div key={index} className="flex gap-2">
              <input
                type="checkbox"
                name={item}
               
                checked={category === item}
                onChange={()=>handleCategory(item)}
              />
              <button className="cursor-pointer uppercase">{item}</button>
            </div>
          );
        })}
      </div>
      {/* Brand Only Data */}
      <h1 className="mt-5 font-semibold text-xl mb-3">Brands</h1>
      <select
        name=""
        value={brand}
        onChange={handleBrand}
        className="bg-white w-full p-2 border-gray-200 border-2 rounded-md"
        id=""
      >
         <option value="All">All Brands</option>
        {brandOnlyData?.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item.toUpperCase()}
            </option>
          );
        })}
      </select>
      {/* Price Range */}
      <h1 className="mt-5 font-semibold text-xl mb-3">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          Price Range: ${priceRange[0]}-${priceRange[1]}
        </label>
        <input
          type="range"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
        />
      </div>
      {/* Range Button */}
      <button onClick={restFiltered} className="bg-red-500 text-white rounded-md px-3 py-1 mt-5 cursor-pointer">
        Reset Filter
      </button>
    </div>
  );
}

export default FilterPage;
