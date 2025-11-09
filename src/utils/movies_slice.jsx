import { createSlice } from "@reduxjs/toolkit";

const movieData = createSlice({
    name: "movie",
    initialState: [],
    reducers: {
        addCategory: (state, action) => {
            state.push(action.payload);
        }
    }
})

export const { addCategory } = movieData.actions;

export default movieData.reducer;