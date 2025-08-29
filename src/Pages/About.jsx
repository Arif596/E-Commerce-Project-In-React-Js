import React from "react";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate=useNavigate()
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-20 mt-10">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8">
        <h1 className="text-4xl  font-bold text-center">About <span className="text-red-600 italic">Urban Mart</span></h1>
        <p className="text-gray-700 text-lg">
          Welcome to <span className="font-semibold text-red-6"></span>
        </p>
        <div className="space-x-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Mission</h2>
          <p className="text-gray-700 text-base mt-5">
            At Urban Mart, Our Mission is to make innovative technology
            accessible to everyone.we are passionate about connecting people
            with the tools and tech they need to thrive in a digital world-all
            at competitive prices and delivered with speed and care
          </p>
        </div>
        <div className="space-x-6">
          <h2 className="text-2xl font-semibold text-red-600">
            Why Choose Urban Mart?
          </h2>
          <ul className="list-disc pl-6 mt-5 text-gray-700 space-y-2">
            <li>Top-Quality Electronics Products from trusted brands </li>
            <li>Lightning-fast and secure shipping</li>
            <li>Reliable customer support,always ready to help</li>
            <li>Easy returns and hassle-free shopping experience</li>
          </ul>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Vision</h2>
          <p className="text-gray-700 text-base">
            We envision a future where technology elevates everyday life.At
            Urban mart, we are commited to staying ahead of the curver,offering
            cutting-edge solution that are both practical and affordable
          </p>
        </div>
        <div className="flex justify-center items-center">

        <button className="bg-red-500 text-white py-2 px-2 rounded-xl " onClick={()=>navigate('/products')} >Start Shopping</button>
        </div>
      </div>
    </div>
  );
}

export default About;
