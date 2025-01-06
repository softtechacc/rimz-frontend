import { fetchCartAsync } from './async-cart';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { RootState } from 'app/store/store';
import { ICart } from 'shared/lib/types';

interface ICartState {
    data: null | ICart;
    status: 'loading' | 'failure' | 'success';
};

const initialState: ICartState = {
    data: null,
    status: 'loading',
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        initCart: (state, action: PayloadAction<ICart>) => {
            state.status = "success";
            state.data = action.payload;
        }
    },
    extraReducers(builder) {
        builder.addCase(fetchCartAsync.fulfilled, (state, action) => {
            state.data = action.payload;
            state.status = "loading";
        });

        builder.addCase(fetchCartAsync.pending, (state, action) => {
            state.status = "loading";
        });

        builder.addCase(fetchCartAsync.rejected, (state, action) => {
            state.status = "failure";
            state.data = null;
        })
    },
});

export const { initCart } = cartSlice.actions;
export const selectCart = (state: RootState) => state.cart;
// export { fetchCartAsync };
export default cartSlice.reducer;
