import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import orderReducer   from './slices/orderSlice';
const store = configureStore({
  reducer: {
    products: productReducer,
    orders:   orderReducer,
  },
  devTools: import.meta.env.DEV,
});
export default store;
