import { UserButton, useUser } from "@clerk/clerk-react";
import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

function ResponsiveMenu({ setOpenSetNav, openSetNav }) {
  const { user } = useUser();
  console.log(user)
  return (
    <div
      className={`${
        openSetNav ? "left-0" : "left-[100%]"
      } fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md  transition-all`}
    >
      <div>
        <div className="flex items-center justify-start gap-3">
          {user ? <UserButton size={50} /> : <FaUserCircle size={50} />}
          <div>
            <h1>Hello,{user?.fullName}</h1>
            <h1 className="text-sm text-slate-500">Premium User</h1>
          </div>
        </div>
        <nav className="mt-12">
          <ul className="flex flex-col gap-7 text-2xl font-semibold">
            <Link
              onClick={() => setOpenSetNav(false)}
              to={"/"}
              className="cursor-pointer"
            >
              <li>Home</li>
            </Link>
            <Link
              onClick={() => setOpenSetNav(false)}
              to={"/products"}
              className="cursor-pointer"
            >
              <li>Products</li>
            </Link>
            <Link
              onClick={() => setOpenSetNav(false)}
              to={"/about"}
              className=" cursor-pointer"
            >
              <li>About</li>
            </Link>
            <Link
              onClick={() => setOpenSetNav(false)}
              to={"/contact"}
              className=" cursor-pointer"
            >
              <li>Contact</li>
            </Link>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default ResponsiveMenu;
