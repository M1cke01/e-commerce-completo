import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../AuthSlice";
import productsReducer from "../../redux/slices/productsSlice";
import userReducer from "../../redux/slices/userSlice";
import orderReducer from "../../redux/slices/orderSlice";
import cartReducer from "../../redux/slices/cartSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productsReducer,
        user: userReducer,
        order: orderReducer,
        cart: cartReducer,
    }
});