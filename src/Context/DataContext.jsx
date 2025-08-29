import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);
export const DataProvider = ({ children }) => {
  const [data, setData] = useState();
  //   Get All Product
  const fetchAllProduct = async () => {
    try {
      const res = await axios.get(
        "https://fakestoreapi.in/api/products?limit=150"
      );
      const ProductData = res.data.products;
      setData(ProductData);
    } catch (error) {
      console.log(error);
    }
  };
  const getUniqueCategory = (data, property) => {
    let newVal = data?.map((currenElement) => {
      return currenElement[property];
    });
    return ["All", ...new Set(newVal)];
  };
  const categoryOnlyData = getUniqueCategory(data, "category");
  console.log(categoryOnlyData);
  const brandOnlyData=getUniqueCategory(data,'brand')
  return (
    <DataContext.Provider
      value={{ data, setData, fetchAllProduct, categoryOnlyData,brandOnlyData }}
    >
      {children}
    </DataContext.Provider>
  );
};

//  Custom Hook
export const GetData = () => useContext(DataContext);
