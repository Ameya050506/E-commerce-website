import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '../api/axiosClient';

// Thunks for async server sync
export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosClient.get('/cart');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch cart');
  }
});

export const addToCartServer = createAsyncThunk(
  'cart/addToCartServer',
  async ({ productId, quantity, selectedColor, selectedSize }, { rejectWithValue }) => {
    try {
      await axiosClient.post('/cart', { productId, quantity, selectedColor, selectedSize });
      const { data } = await axiosClient.get('/cart');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add item to cart');
    }
  }
);

export const updateQuantityServer = createAsyncThunk(
  'cart/updateQuantityServer',
  async ({ cartId, quantity }, { rejectWithValue }) => {
    try {
      await axiosClient.put(`/cart/${cartId}`, { quantity });
      const { data } = await axiosClient.get('/cart');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update quantity');
    }
  }
);

export const removeFromCartServer = createAsyncThunk(
  'cart/removeFromCartServer',
  async (cartId, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/cart/${cartId}`);
      const { data } = await axiosClient.get('/cart');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to remove item');
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToCartServer.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(updateQuantityServer.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeFromCartServer.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;