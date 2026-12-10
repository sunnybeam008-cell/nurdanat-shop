import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
    name: "counter",

    initialState: {
        cart: [],
        value: 0
    },

    reducers: {
        increment: (state, action) => {
            state.cart.push({
                ...action.payload,
                quantity: 1
            });

            state.value += Number(action.payload.price);
        },

        changeQuantity: (state, action) => {
            const { index, amount } = action.payload;

            state.cart[index].quantity += amount;

            if (state.cart[index].quantity <= 0) {
                state.cart.splice(index, 1);
            }

            state.value = 0;

            state.cart.forEach(item => {
                state.value += Number(item.price) * item.quantity;
            });
        },

        removeItem: (state, action) => {
            state.cart.splice(action.payload, 1);

            state.value = 0;

            state.cart.forEach(item => {
                state.value += Number(item.price) * item.quantity;
            });
        },
    }
});

export const { increment, changeQuantity, removeItem } =
    CounterSlice.actions;

export default CounterSlice.reducer;