import React, { useState } from "react";
import useLocation from "../Hooks/useLocation";
import Header from "./Header";
import Footer from "./Footer";

function Layout({ children }) {
  const { location, getLocation, loading } = useLocation();
  const [OpenDropdown, setOpneDropDown] = useState(false);
  return (
    <>
      <Header
        location={location}
        getLocation={getLocation}
        loading={loading}
        OpenDropdown={OpenDropdown}
        setOpneDropDown={setOpneDropDown}
      />
      <main>{loading ? <p>Loading location...</p> : children}</main>
      <Footer />
    </>
  );
}

export default Layout;
