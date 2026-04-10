import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
const getApiBase = () => import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const fetchOrders = createAsyncThunk(
  'orders/fetchAll',
  async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${getApiBase()}/orders`, {
        params: { page, limit },
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch orders');
    }
  }
);
export const createOrder = createAsyncThunk(
  'orders/create',
  async (orderData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${getApiBase()}/orders`, orderData);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to create order'
      );
    }
  }
);
const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    items:       [],
    meta:        { total: 0, page: 1, limit: 10, totalPages: 1 },
    loading:     false,
    error:       null,
    submitting:  false,
    submitError: null,
    lastCreated: null,
  },
  reducers: {
    clearOrderError(state) {
      state.error       = null;
      state.submitError = null;
    },
    clearLastCreated(state) {
      state.lastCreated = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items   = action.payload.data;
        state.meta    = action.payload.meta;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });
    builder
      .addCase(createOrder.pending, (state) => {
        state.submitting  = true;
        state.submitError = null;
        state.lastCreated = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.submitting  = false;
        state.lastCreated = action.payload.data;
        state.items.unshift(action.payload.data);
        state.meta.total += 1;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.submitting  = false;
        state.submitError = action.payload;
      });
  },
});
export const { clearOrderError, clearLastCreated } = orderSlice.actions;
export const selectOrders       = (state) => state.orders.items;
export const selectOrderMeta    = (state) => state.orders.meta;
export const selectOrderLoading = (state) => state.orders.loading;
export const selectOrderError   = (state) => state.orders.error;
export const selectOrderSubmitting  = (state) => state.orders.submitting;
export const selectOrderSubmitError = (state) => state.orders.submitError;
export const selectLastCreated  = (state) => state.orders.lastCreated;
export default orderSlice.reducer;
