import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../lib/apiClient';
import { logoutUser } from '../auth/authSlice';

const initialState = {
  cart: null,
  status: 'idle',
  error: null,
};

const handleError = (error, rejectWithValue) => {
  const message = error.response?.data?.message || error.message || 'Request failed';
  return rejectWithValue(message);
};

export const fetchCart = createAsyncThunk(
  'cart/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get('/cart');
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/add',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/cart/add', payload);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/update',
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.put(`/cart/update/${itemId}`, { quantity });
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const removeCartItem = createAsyncThunk(
  'cart/remove',
  async (itemId, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.delete(`/cart/remove/${itemId}`);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(logoutUser.fulfilled, () => initialState);
  },
});

export default cartSlice.reducer;

