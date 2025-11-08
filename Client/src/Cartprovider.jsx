import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
   useEffect(() => {
    const fetchCart = async () => {
      try {
        const url = "http://localhost:3000/api/cart";
        const response = await fetch(url, { method: "GET" });

        if (!response.ok) throw new Error("Failed to fetch cart");

        const res = await response.json();
        setCart(res.items); // backend returns { items: [...], total: ... }
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    fetchCart();
  }, []);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};
