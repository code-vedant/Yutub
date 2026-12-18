import { createSlice } from "@reduxjs/toolkit";
import { getErrorMessage } from "../utils/errorMessage.js";

const globalErrorSlice = createSlice({
  name: "globalError",
  initialState: { message: null },
  reducers: {
    setError: (state, action) => {
      state.message = getErrorMessage(action.payload);
    },
    clearError: (state) => {
      state.message = null;
    },
  },
});

export const { setError, clearError } = globalErrorSlice.actions;
export default globalErrorSlice.reducer;
