import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/productSlice";
import masterReducer from "../features/master/masterSlice";

export const store = configureStore({
    reducer: {
        product: productReducer,
        master: masterReducer,
    }
})