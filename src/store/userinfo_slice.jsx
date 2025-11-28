import { createSlice } from "@reduxjs/toolkit";

const userinfo = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    removeUser: (state, action) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { addUser, removeUser } = userinfo.actions;

export default userinfo.reducer;
