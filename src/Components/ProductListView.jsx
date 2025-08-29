import React from "react";
import { useNavigate } from "react-router-dom";
import { UseCart } from "../Context/CartContext";

function ProductListView({ product }) {
  const navigate = useNavigate();
  const { addToCart } = UseCart();
  return (
    <div className="space-y-4 mt-2 rounded-md">
      <div className="bg-gray-100 flex gap-7 items-center p-2 rounded-md">
        <img
          src={product.image}
          alt={product.title}
          className="h-60 w-60 rounded-md cursor-pointer"
          onClick={() => navigate(`/products/${product.id}`)}
        />
        <div className="space-y-2">
          <h1 className="font-bold text-xl line-clamp-3 hover:text-red-500 w-full">
            {product.title}
          </h1>
          <p className="font-semibold flex items-center text-lg">
            <span className="text-4xl">{product.price}</span>({product.discount}
            % off)
          </p>
          <p>
            {" "}
            FREE Delivery <span className="font-semibold">Friday,29 Aug</span>
            <br />
            Or Fastest Delivery <span>Tomorrow,29 Aug</span>
          </p>
          <button
            onClick={() => addToCart(product)}
            className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductListView;
