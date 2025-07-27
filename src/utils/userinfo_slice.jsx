import { createSlice } from "@reduxjs/toolkit";

const userinfo = createSlice({
  name: "user",
  initialState: null,
  reducers: {
    addUser: (state, action) => {
      return action.payload;
    },
    removeUser: (state, action) => {
      return null;
    },
  },
});

export const { addUser, removeUser } = userinfo.actions;

export default userinfo.reducer;
