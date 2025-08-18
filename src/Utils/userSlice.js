import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        isLoading: true, // Add loading state
    },
    reducers: {
        addUser: (state, action) => {
            state.user = action.payload;
            state.isLoading = false;
        },
        removeUser: (state) => {
            state.user = null;
            state.isLoading = false;
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        }
    }
});

export const { addUser, removeUser, setLoading } = userSlice.actions;
export default userSlice.reducer;