import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
  name: "requests",
  initialState: null,
  reducers: {
    addRequests: (_state, action) => action.payload,
    removeRequests: (state, action) => {
      const newArray = state.filter((r) => r._id != action.payload);
      return newArray;
    },
  },
});

export default requestsSlice.reducer;
export const { addRequests, removeRequests } = requestsSlice.actions;
