import { createAsyncThunk } from "@reduxjs/toolkit";
import { cartService } from "shared/services";

export const fetchCartAsync = createAsyncThunk(
    'cart/fetchCartAsync',
    async (locale?: string) => {
        const response = await cartService.getOrCreateToken(locale);
        return response
    }
)