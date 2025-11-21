import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../lib/apiClient';

const initialState = {
  userOrders: [],
  allOrders: [],
  status: 'idle',
  error: null,
};

const handleError = (error, rejectWithValue) => {
  const message = error.response?.data?.message || error.message || 'Request failed';
  return rejectWithValue(message);
};

export const createOrder = createAsyncThunk(
  'orders/create',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/orders', payload);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const fetchOrders = createAsyncThunk(
  'orders/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get('/orders');
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const fetchAllOrders = createAsyncThunk(
  'orders/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get('/orders/all');
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.put(`/orders/${id}/status`, { status });
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.fulfilled, (state, action) => {
        state.userOrders.unshift(action.payload);
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.userOrders = action.payload;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.allOrders = action.payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.allOrders = state.allOrders.map((order) =>
          order._id === action.payload._id ? action.payload : order
        );
      });
  },
});

export default ordersSlice.reducer;

