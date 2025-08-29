import React from "react";
import { UseCart } from "../Context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining, MdShoppingCartCheckout } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { useUser } from "@clerk/clerk-react";
import useLocation from "../Hooks/useLocation";
import emptyCart from "../assets/empty-cart.png";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItem, updateQuantity, removeCart } = UseCart();
  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const { user } = useUser();
  const { location, getLocation } = useLocation();

  const navigate = useNavigate();
  return (
    <div className="mt-10 max-w-6xl mx-auto mb-5">
      {cartItem.length > 0 ? (
        <div>
          <div className="mt-10">
            {cartItem.map((item, index) => {
              return (
                <div
                  key={index}
                  className="bg-gray-100 p-5 rounded-md flex items-center justify-between mt-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.image}
                      className="w-20 h-20 rounded-md"
                    />
                    <div>
                      <h1 className="w-[300px] line-clamp-2">{item.title}</h1>
                      <p className="text-red-500 font-semibold text-lg">
                        ${item.price}
                      </p>
                    </div>
                  </div>
                  <div className="bg-red-500 text-white flex gap-4 p-2 rounded-md font-bold text-xl ">
                    <button
                      className="cursor-pointer"
                      onClick={() => updateQuantity(item.id, "decrease")}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, "increase")}
                      className="cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="hover:bg-blue-200 transition-all rounded-full p-3 hover:shadow-2xl">
                    <FaTrashAlt
                      onClick={() => removeCart(item.id)}
                      className="text-red-500 cursor-pointer text-2xl"
                    />
                  </span>
                </div>
              );
            })}
          </div>
          {/* Deliver Info */}
          <div className="grid grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-20 mt-3 ">
            <div className="bg-gray-200 rounded-md p-7  space-y-2 border border-l-black">
              <h1 className="text-gray-800 font-bold text-xl mb-3">
                Delivery Info
              </h1>
              <div className="flex flex-col space-y-1">
                <label htmlFor="Full Name">Full Name</label>
                <input
                  type="text"
                  className="p-2 rounded-md"
                  placeholder="Enter Your Name"
                  value={user?.fullName}
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="Full Name">Email</label>
                <input
                  type="text"
                  className="p-2 rounded-md"
                  placeholder="Enter Your Email"
                  value={user?.primaryEmailAddress.emailAddress}
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label htmlFor="Address">Address</label>
                <input
                  type="text"
                  className="p-2 rounded-md"
                  placeholder="Enter Your Address"
                  value={location?.results?.[0]?.formatted}
                />
              </div>
              {/*State */}
              <div className="flex w-full gap-5">
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="state">State</label>
                  <input
                    type="text"
                    placeholder="Enter Your State"
                    className="p-2 rounded-md w-full"
                    value={location?.results?.[0]?.components?.state}
                  />
                </div>
                {/* Postal Code */}
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="state">Post Code</label>
                  <input
                    type="text"
                    placeholder="Enter Your PostCode"
                    className="p-2 rounded-md w-full"
                    value={location?.results?.[0]?.components?.postcode}
                  />
                </div>
              </div>
              <div className="flex w-full gap-9">
                {/* Country */}
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="state">Country</label>
                  <input
                    type="text"
                    placeholder="Enter Your Country"
                    className="p-2 rounded-md w-full"
                  />
                </div>
                {/* Phone Num */}
                <div className="flex flex-col space-y-1 w-full">
                  <label htmlFor="state">Phone Num</label>
                  <input
                    type="text"
                    placeholder="Enter Your Country"
                    className="p-2 rounded-md w-full"
                  />
                </div>
              </div>
              <div>
                <button className="bg-red-500 py-3 px-3 mt-2 text-white rounded-lg hover:bg-red-800 hover:transition-all cursor-pointer">
                  Submit
                </button>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-xl">------ OR -------</p>
                <button
                  onClick={getLocation}
                  className="bg-blue-500 py-3 px-3 mt-2 text-white rounded-lg hover:transition-all cursor-pointer"
                >
                  Detect Location
                </button>
              </div>
            </div>
            {/* Bill Detail Section */}
            <div className="bg-gray-200 rounded-md p-7 space-y-2 border border-l-black">
              <h1 className="text-gray-800 font-bold text-xl mb-3">
                Bill Detail
              </h1>
              {/* Total Items */}
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <LuNotebookText />
                  Items Total
                </h1>
                <p>${totalPrice}</p>
              </div>
              {/* Delivery Charge */}
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <MdDeliveryDining />
                  Delivery Charge
                </h1>
                <p className="text-red-500 font-semibold">
                  <span className="text-gray-600 line-through mr-3">$25</span>
                  FREE
                </p>
              </div>
              {/* Handling Charge */}
              <div className="flex justify-between items-center">
                <h1 className="flex gap-1 items-center text-gray-700">
                  <GiShoppingBag />
                  Handling Charge
                </h1>
                <p className="text-red-500 font-semibold">$5</p>
              </div>
              <hr className="text-gray-200 mt-2" />
              <div className="flex justify-between items-center">
                <h1 className="font-semibold text-lg">Grand Total</h1>
                <p className="font-semibold text-lg">${totalPrice + 5}</p>
              </div>
              <div className="mt-4">
                <h1 className="font-semibold mb-5">Apply Promo Code</h1>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter Code"
                    className="p-2 rounded-md w-full"
                  />
                  <button className="bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md">
                    Apply
                  </button>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center justify-center gap-2 bg-red-500 text-white px-3 py-2 rounded-md w-full cursor-pointer mt-4">
                  <MdShoppingCartCheckout className="w-5 h-5" />
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 justify-center items-center h-[600px]">
          <h1 className="text-red-500/80 font-bold text-5xl text-muted">
            Oh no! Your Cart is Empty
          </h1>
          <img src={emptyCart} alt="" className="w-[400px]" />
          <button
            onClick={() => navigate("/products")}
            className="bg-red-500 px-3 py-2 text-white rounded-md cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
