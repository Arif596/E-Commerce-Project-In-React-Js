import React from "react";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";

// Previous Arrow Component
export const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div onClick={onClick} className={`arrow ${className}`} style={{ zIndex: 3 }}>
      <AiOutlineArrowLeft
        style={{
          ...style,
          display: "block",
          borderRadius: "50px",
          background: "#f53347",
          color: "white",
          position: "absolute",
          padding: "2px",
          left: "33px",
        }}
        className="arrows"
      />
    </div>
  );
};

// Next Arrow Component
export const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div onClick={onClick} className={`arrow ${className}`} style={{ zIndex: 3 }}>
      <AiOutlineArrowRight
        style={{
          ...style,
          display: "block",
          borderRadius: "50px",
          background: "#f53347",
          color: "white",
          position: "absolute",
          padding: "2px",
          right: "33px",
       
        }}
        className="arrows"
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#555")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f53347")}
      />
    </div>
  );
};
