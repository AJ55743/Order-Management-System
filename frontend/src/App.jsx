import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout/Layout';
import ProductsPage    from './pages/ProductsPage';
import OrdersPage      from './pages/OrdersPage';
import CreateOrderPage from './pages/CreateOrderPage';
export default function App() {
  return (
    <Provider store={store}>
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/"        element={<ProductsPage />} />
              <Route path="/orders"  element={<OrdersPage />} />
              <Route path="/create"  element={<CreateOrderPage />} />
              <Route path="*"        element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </Provider>
  );
}
