import { useState, createContext, type ReactNode } from "react";
import { type CartItems } from "../types";

type AppContextType = {
  cartItems: CartItems[];
  getItemQuantity: (id: number) => number;
  addToCart: (id: number, title: string, image: string, price: number) => void;
  decreaseFromCart: (id: number) => void;
  removeFromCart: (id: number) => void;
};

export const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {

  const [cartItems, setCartItems] = useState<CartItems[]>([])


  function getItemQuantity(id: number) {
    return cartItems.find(item => item.id === id)?.quantity || 0
  }

  function addToCart(id: number, title: string, image: string, price: number) {
    setCartItems(currentItems => {
      const existingItem = currentItems.find(item => item.id === id);
      return existingItem
        ? [...currentItems.filter(item => item.id !== id), { ...existingItem, quantity: existingItem.quantity + 1 }]
        : [...currentItems, { id, title, image, price, quantity: 1 }]
    })
  }

  function decreaseFromCart(id: number) {
    setCartItems(currentItems => {
      const item = currentItems.find(item => item.id === id);
      return item
        ? [...currentItems.filter(item => item.id !== id), { ...item, quantity: Math.max(item.quantity - 1, 0) }]
        : currentItems;
    })
  }

  function removeFromCart(id: number) {
    setCartItems(currentItems => {
      return currentItems.filter(item => item.id !== id)
    })

  }
  return (
    <AppContext.Provider value={{
      cartItems,
      addToCart,
      getItemQuantity,
      decreaseFromCart,
      removeFromCart
    }}>
      {children}
    </AppContext.Provider>
  );
}