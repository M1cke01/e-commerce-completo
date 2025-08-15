import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api";
import { ASYNC_STATUS } from "../../constants/asyncStatus";
import { FETCH_PRODUCTS } from "../../constants/actionTypes";

export const fetchProducts = createAsyncThunk(FETCH_PRODUCTS, async () => {
  const response = await api.get('products/');
  return response.data;
});

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
        .addCase(fetchProducts.pending, (state) => {
            state.status = ASYNC_STATUS.PENDING;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = ASYNC_STATUS.FULFILLED;
            state.items = action.payload;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.status = ASYNC_STATUS.REJECTED;
            state.error = action.error.message;
        });
  },
});

export const { setProducts } = productsSlice.actions;
export default productsSlice.reducer;
