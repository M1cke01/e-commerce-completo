import { createSlice } from "@reduxjs/toolkit";
import { loadCartFromLocalStorage, saveCartToLocalStorage } from "../../helpers/localStorageHelpers";



const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: loadCartFromLocalStorage(),
    },
    reducers: {
        setCartItems: (state, action) => {
            state.items = action.payload;
        },
        addToCart: (state, action) => {
            console.log("afregado", action.payload);
            const product = action.payload;
            const existingItem = state.items.find(item => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ product, quantity: 1});
            }
            saveCartToLocalStorage(state.items);
        },
        removeFromCart: (state, action) => {
            const productId = action.payload.id;
            const existingItem = state.items.find(item => item.product.id === productId);
            if (existingItem) {
                existingItem.quantity -= 1;
                if (existingItem.quantity <= 0) {
                    state.items = state.items.filter(item => item.product.id !== productId);
                }
            }
            saveCartToLocalStorage(state.items);
        },
        clearCart: (state) => {
            state.items = [];
            saveCartToLocalStorage(state.items);
        },
    },
});

export const { addToCart, removeFromCart, clearCart, setCartItems } = cartSlice.actions;
export default cartSlice.reducer;