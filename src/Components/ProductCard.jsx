import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { UseCart } from "../Context/CartContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = UseCart();
  return (
    <div className="border relative border-gray-300 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max">
      <img
        src={product.image}
        className="bg-gray-100 aspect-square"
        alt=""
        onClick={() => navigate(`/products/${product.id}`)}
      />
      <h1 className="line-clamp-2 p-1 font-semibold">{product.title}</h1>
      <p className="my-1 text-lg text-gray-800 font-bold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-red-500 rounded-md px-3 py-2 text-lg text-white cursor-pointer flex gap-1 items-center justify-center font-semibold w-full sm:w-[150px]"
      >
        <IoCartOutline className="w-5 h-6" />
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;
