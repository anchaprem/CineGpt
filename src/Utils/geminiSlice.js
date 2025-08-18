import {createSlice} from '@reduxjs/toolkit';

const geminiSlice = createSlice({
    name: 'gemini',
    initialState:{
        isGeminiSearchEnabled: false,
        movieResults: [],
    },
    reducers:{
        toggleGptSearch:(state,action)=>{
            state.isGeminiSearchEnabled = !state.isGeminiSearchEnabled;
        },
    }
})

export const { toggleGptSearch} = geminiSlice.actions;
export default geminiSlice.reducer;
