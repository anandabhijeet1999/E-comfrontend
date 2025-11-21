import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../lib/apiClient';

const initialState = {
  items: [],
  selectedProduct: null,
  pagination: { page: 1, pages: 1, total: 0 },
  status: 'idle',
  error: null,
  filters: {
    search: '',
    category: '',
    page: 1,
  },
};

const handleError = (error, rejectWithValue) => {
  const message = error.response?.data?.message || error.message || 'Request failed';
  return rejectWithValue(message);
};

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (params, { rejectWithValue, getState }) => {
    try {
      const { filters } = getState().products;
      const query = { ...filters, ...params };
      const { data } = await apiClient.get('/products', { params: query });
      return { data, filters: query };
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get(`/products/${id}`);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/create',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/products', payload);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, values }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.put(`/products/${id}`, values);
      return data;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/products/${id}`);
      return id;
    } catch (error) {
      return handleError(error, rejectWithValue);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data.items;
        state.pagination = action.payload.data.pagination;
        state.filters = { ...state.filters, ...action.payload.filters };
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.items = state.items.map((item) =>
          item._id === action.payload._id ? action.payload : item
        );
        if (state.selectedProduct?._id === action.payload._id) {
          state.selectedProduct = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      });
  },
});

export const { setFilters } = productsSlice.actions;
export default productsSlice.reducer;

