import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
const STORAGE_KEY = "shopease-cart";

// Read the saved cart from LocalStorage (runs once when the app starts)
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);
  const [toast, setToast] = useState(null);

  // Save the cart every time it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  // Hide the toast message automatically
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Add a product. If it is already in the cart, increase its quantity instead
  function addToCart(product, quantity = 1) {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...items,
        { id: product.id, title: product.title, price: product.price, image: product.image, quantity },
      ];
    });
    setToast({ id: Date.now(), text: "Added to your cart" });
  }

  function removeFromCart(id) {
    setCartItems((items) => items.filter((item) => item.id !== id));
  }

  function increaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  }

  // Quantity never goes below 1 (use remove to delete an item)
  function decreaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  // Total number of items including quantities (2 + 3 = 5)
  function getCartCount() {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  function getCartTotal() {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  const value = {
    cartItems, toast, addToCart, removeFromCart, increaseQuantity,
    decreaseQuantity, clearCart, getCartCount, getCartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook so components can write: const { addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}
