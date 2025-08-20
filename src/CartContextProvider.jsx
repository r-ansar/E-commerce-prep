import React, { useReducer } from "react";
import { CartContext } from "./CartContext";
const Initial = {cart: []};
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":{
      const item = action.payload;
      const exists = state.cart.find(p => p.id === item.id);
      if (exists) {
        return {
          ...state,
          cart: state.cart.map(p =>
            p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
          )
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...item, quantity: 1 }]
        };
      }
    }
    case "ADD_ONE":
      return {
        ...state,
        cart: state.cart
          .map(p =>
            p.id === action.payload
              ? { ...p, quantity: p.quantity + 1 }
              : p
          )
      };
    case "REMOVE_ONE":
      return {
        ...state,
        cart: state.cart
          .map(p =>
            p.id === action.payload
              ? { ...p, quantity: p.quantity - 1 }
              : p
          )
          .filter(p => p.quantity > 0) // remove if quantity hits 0
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(p => p.id !== action.payload)
      };

    case "CLEAR_CART":
      return { ...state, cart: [] };

    default:
      return state;
  }
};
export const ContextProvider = ({ children }) => {
  
  const [state, dispatch] = useReducer(cartReducer, Initial);
  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
