import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);
  // const addToCart = (product ) => {
  //   setCartItem([...cartItem, product]);
  //   console.log(cartItem)
  // };
  const addToCart = (product) => {
    const existingItem = cartItem.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItem(
        cartItem.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      toast.success("Product Quentity Increased!!");
    } else {
      setCartItem([...cartItem, { ...product, quantity: 1 }]);
      toast.success("Product is Added to Cart");
    }
  };

  // Update Quantity
  const updateQuantity = (productId, action) => {
    setCartItem((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            let newQuantity = item.quantity;
            if (action === "increase") {
              newQuantity += 1;
              toast.success("Quantity increased");
            }
            if (action === "decrease") {
              newQuantity -= 1;
              toast.success("Quantity decreased");
            }

            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }

          return item;
        })
        .filter((item) => item !== null)
    );
  };

  // Remove Cart
  const removeCart = (id) => {
    setCartItem((prevCart) => prevCart.filter((item) => item.id !== id));
    toast.success("Product is Successfully Deleted");
  };
  return (
    <CartContext.Provider
      value={{ removeCart, updateQuantity, cartItem, setCartItem, addToCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
export const UseCart = () => useContext(CartContext);
