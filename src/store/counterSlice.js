import { createSlice } from "@reduxjs/toolkit";

const initialState = { count: 0, isVisible: true };
const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count++;
    },
    decrement: (state) => {
      state.count--;
    },
    increaseBy: (state, action) => {
      state.count += action.payload;
    },
    toggle: (state) => {
      state.isVisible = !state.isVisible;
    },
  },
});

export const { increment, decrement, increaseBy, toggle } =
  counterSlice.actions;

export default counterSlice.reducer;
