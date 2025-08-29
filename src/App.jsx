import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Cart from "./Pages/Cart";

import Layout from "./Components/Layout";
import SinglePage from "./Pages/SinglePage";
import Categoryproduct from "./Pages/Categoryproduct";
function App() {
  return (
    <BrowserRouter>
      <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />      
        <Route path="/products/:id" element={<SinglePage />} />      
        <Route path="/category/:category" element={<Categoryproduct />} />      
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
     </Layout>
    </BrowserRouter>
  );
}

export default App;
