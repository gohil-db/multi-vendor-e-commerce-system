import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getProducts } from "../../api/productApi"

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (params = {}, {rejectWithValue }) => {
    try {
        const response = await getProducts(params)
        return response.data
    } catch (error) {
        return rejectWithValue( error.response?.data || error.message )
    }
})

const initialState = {
    products: [],
    loading: false,
    error: null,
    links: {},
    meta: {},
}


const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload.data;
            state.meta = action.payload.meta;
            state.links = action.payload.links;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export default productSlice.reducer;