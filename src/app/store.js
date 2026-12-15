import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";

const savedCart = localStorage.getItem("cartItems");

export const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
    preloadedState: savedCart
        ? { cart: JSON.parse(savedCart) }
        : undefined,
});

store.subscribe(() => {
    localStorage.setItem(
        "cartItems",
        JSON.stringify(store.getState().cart)
    );
});
