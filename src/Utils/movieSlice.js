import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: "movies",
    initialState: {
        popularMovies: [],
        topRatedMovies: [],
        nowPlayingMovies: [],
        upcomingMovies: [],
    },
    reducers: {
        addPopularMovies: (state, action) => {
            state.popularMovies = action.payload;
        },
        addTopRatedMovies: (state, action) => {
            state.topRatedMovies = action.payload;
        },
        addNowPlayingMovies: (state, action) => {
            state.nowPlayingMovies = action.payload;
        },
        addUpcomingMovies: (state, action) => {
            state.upcomingMovies = action.payload;
        }
    }
});

export const { 
    addPopularMovies, 
    addTopRatedMovies, 
    addNowPlayingMovies, 
    addUpcomingMovies 
} = movieSlice.actions;

export default movieSlice.reducer;