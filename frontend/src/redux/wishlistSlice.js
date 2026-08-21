import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '../api/axiosClient';

export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosClient.get('/wishlist');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch wishlist');
  }
});

export const toggleWishlistServer = createAsyncThunk(
  'wishlist/toggleWishlistServer',
  async (productId, { rejectWithValue }) => {
    try {
      await axiosClient.post('/wishlist/toggle', { productId });
      const { data } = await axiosClient.get('/wishlist');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to modify wishlist');
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleWishlistServer.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export default wishlistSlice.reducer;