import React, { useContext, useState } from "react";
import { MapPin } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgClose } from "react-icons/cg";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { Moon, Sun } from "lucide-react";
import { UseCart } from "../Context/CartContext";
import { ThemeContext } from "../Context/ThemeContext";
import ResponsiveMenu from "./ResponsiveMenu";
function Header({ location, getLocation, OpenDropdown, setOpneDropDown }) {
  const { cartItem } = UseCart();
  const toggleDropDown = () => {
    setOpneDropDown(!OpenDropdown);
  };
  const { theme, setTheme, toggleTheme } = useContext(ThemeContext);
  const [openSetNav, setOpenSetNav] = useState(false);
  return (
    <div className="bg-white py-3 shadow-2xl  px-4 md:px-0">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex gap-7 items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="font-serif text-red-500">Urban</span>Mart
            </h1>
          </Link>
          {/* For Location */}
          <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
            <MapPin className="text-red-500" />
            <span className="font-semibold">
              {location ? (
                <div className="-space-y-2">
                  {/* <p>{location.results[0].components.country}</p> */}
                  <p>{location.results[0].components.state}</p>
                  <p>{location.results[0].components.city}</p>
                </div>
              ) : (
                "Add Address"
              )}
            </span>
            <FaCaretDown onClick={toggleDropDown} />
          </div>
          {OpenDropdown ? (
            <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md ">
              <h1 className="font-semibold mb-4 text-xl flex justify-between">
                Change Location{" "}
                <span onClick={toggleDropDown}>
                  <CgClose />
                </span>
              </h1>
              <button
                className="bg-blue-500 text-white py-1 px-1 w-50 rounded-full hover:bg-amber-600 cursor-pointer"
                onClick={getLocation}
              >
                Detect My Location
              </button>
            </div>
          ) : null}
        </div>
        {/* Menu Section */}
        <nav className="flex gap-7 items-center">
          <ul className="md:flex items-center font-semibold gap-7 text-xl hidden">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-blue-700"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink
              to={"/products"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-blue-700"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Products</li>
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-blue-700"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all border-blue-700"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>
          <Link to={"/cart"} className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">
              {cartItem.length}
            </span>
          </Link>
          {/* Toggle Theme Button */}
          <div className="hidden md:block">
            <button
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 ml-3 transition-colors duration-200"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="text-yellow-400 h-5 w-5" />
              ) : (
                <Moon className="text-gray-900 dark:text-gray-300 h-5 w-5" />
              )}
            </button>
          </div>
          <div className="ml-1 whitespace-nowrap hidden md:block">
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
          {openSetNav ? (
            <HiMenuAlt3
              onClick={() => setOpenSetNav(false)}
              className="h-7 w-7 md:hidden"
            />
          ) : (
            <HiMenuAlt1
              onClick={() => setOpenSetNav(true)}
              className="h-7 w-7 md:hidden"
            />
          )}
        </nav>
      </div>
      <ResponsiveMenu openSetNav={openSetNav} setOpenSetNav={setOpenSetNav}/>
    </div>
  );
}

export default Header;
