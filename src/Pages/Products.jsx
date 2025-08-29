import React, { useEffect, useState } from "react";
import { GetData } from "../Context/DataContext";
import FilterPage from "../Components/FilterPage";
import Loading from "../assets/Loading4.webm";
import ProductCard from "../Components/ProductCard";
import Pagination from "../Components/Pagination";
import Lottie from 'lottie-react';
import notFound  from '../assets/notfound.json'
function Products() {
  const { data, fetchAllProduct } = GetData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchAllProduct();
    window.scrollTo(0,0)
  }, []);
  useEffect(() => {
    setPage(1);
  }, [search, brand, category, priceRange]);
  const handleCategory = (selectedCategory) => {
    setCategory(selectedCategory === category ? "All" : selectedCategory);
  };
  const handleBrand = (event) => {
    setBrand(event.target.value);
  };
  const filteredData = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      (brand === "All" || item.brand === brand) &&
      item.price >= priceRange[0] &&
      item.price <= priceRange[1]
  );
  console.log("All Filtered", filteredData);
  const restFiltered = () => {
    setSearch("");
    setBrand("All");
    setCategory("All");
    setPriceRange([0, 5000]);
  };
  // Pagination
  const pageHandler = (pageselected) => {
    setPage(pageselected);
  };
  const dynamicPage = Math.ceil(filteredData?.length / 8);
  return (
    <div className="max-w-6xl mx-auto px-4 mb-10 mt-17">
      {data?.length > 0 ? (
        <>
          <div className="flex gap-8 ">
            <FilterPage
              search={search}
              setSearch={setSearch}
              category={category}
              handleCategory={handleCategory}
              brand={brand}
              handleBrand={handleBrand}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              restFiltered={restFiltered}
            />
            {filteredData?.length > 0 ? (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                  {filteredData
                    .slice(page * 8 - 8, page * 8)
                    .map((product, index) => {
                      return <ProductCard key={index} product={product} />;
                    })}
                </div>
                <Pagination
                  pageHandler={pageHandler}
                  page={page}
                  dynamicPage={dynamicPage}
                />
              </div>
            ) : (
              <div className="flex justify-center items-center md:h-[660px] md:w-[900px] mt-10">
                <Lottie animationData={notFound} clasID='w-[500px]'/>
              </div>
            )}
          </div>
        </>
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

export default Products;
