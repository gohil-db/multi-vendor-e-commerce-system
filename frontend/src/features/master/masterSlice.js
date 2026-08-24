import {createSlice, createAsyncThunk,} from "@reduxjs/toolkit";
import { getMasterData } from "../../api/masterApi";

export const fetchMasterData = createAsyncThunk(
    "master/fetchMasterData",
    async (_, { rejectWithValue }) => {
        try {
            const response = await getMasterData();
            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data
            );
        }
    }
);

const initialState = {
    vendors: [],
    categories: [],
    brands: [],
    loading: false,
    loaded: false,
    error: null,
};

const masterSlice = createSlice({
    name: "master",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchMasterData.pending, (state) => {
            state.loading = true;
        })
        .addCase(fetchMasterData.fulfilled, (state, action) => {
            state.loading = false;
            state.loaded = true;
            state.vendors = action.payload.vendors;
            state.categories = action.payload.categories;
            state.brands = action.payload.brands;
        })
        .addCase(fetchMasterData.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
});

export default masterSlice.reducer;