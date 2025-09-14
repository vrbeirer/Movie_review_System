import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (params = {}) => {
    const response = await axios.get(`${API_BASE_URL}/movies`, { params });
    return response.data;
  }
);

export const fetchFeaturedMovies = createAsyncThunk(
  'movies/fetchFeatured',
  async () => {
    const response = await axios.get(`${API_BASE_URL}/movies/featured`);
    return response.data;
  }
);

const initialState = {
  movies: [],
  featuredMovies: [],
  isLoading: false,
  error: null,
};

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = action.payload.data.movies;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchFeaturedMovies.fulfilled, (state, action) => {
        state.featuredMovies = action.payload.data.movies;
      });
  },
});

export default movieSlice.reducer;