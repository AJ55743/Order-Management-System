import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { createOrder } from './orderSlice';
const getApiBase = () => import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async ({ page = 1, limit = 12 } = {}, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${getApiBase()}/products`, {
        params: { page, limit },
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch products');
    }
  }
);
export const createProduct = createAsyncThunk(
  'products/create',
  async (productData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${getApiBase()}/products`, productData);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create product');
    }
  }
);
const productSlice = createSlice({
  name: 'products',
  initialState: {
    items:      [],
    meta:       { total: 0, page: 1, limit: 12, totalPages: 1 },
    loading:    false,
    error:      null,
    creating:   false,
    createError: null,
  },
  reducers: {
    clearProductError(state) {
      state.error = null;
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items   = action.payload.data;
        state.meta    = action.payload.meta;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });
    builder
      .addCase(createProduct.pending, (state) => {
        state.creating    = true;
        state.createError = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.creating = false;
        state.items.unshift(action.payload.data);
        state.meta.total += 1;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.creating    = false;
        state.createError = action.payload;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        const order = action.payload.data;
        if (order && order.product_id && order.remaining_stock !== undefined) {
          const product = state.items.find((p) => p.id === order.product_id);
          if (product) {
            product.stock_quantity = order.remaining_stock;
          }
        }
      });
  },
});
export const { clearProductError } = productSlice.actions;
export const selectProducts    = (state) => state.products.items;
export const selectProductMeta = (state) => state.products.meta;
export const selectProductLoading = (state) => state.products.loading;
export const selectProductError   = (state) => state.products.error;
export const selectProductCreating = (state) => state.products.creating;
export const selectProductCreateError = (state) => state.products.createError;
export default productSlice.reducer;
