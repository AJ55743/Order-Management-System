import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchOrders,
  selectOrders, selectOrderMeta,
  selectOrderLoading, selectOrderError,
} from '../store/slices/orderSlice';
import OrderCard from '../components/Orders/OrderCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
export default function OrdersPage() {
  const dispatch = useDispatch();
  const orders   = useSelector(selectOrders);
  const meta     = useSelector(selectOrderMeta);
  const loading  = useSelector(selectOrderLoading);
  const error    = useSelector(selectOrderError);
  useEffect(() => {
    dispatch(fetchOrders({ page: 1, limit: 10 }));
  }, [dispatch]);
  const handlePageChange = (page) => {
    dispatch(fetchOrders({ page, limit: meta.limit }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total_price), 0);
  const revenueFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(totalRevenue);
  if (loading && !orders.length) return <LoadingSpinner fullPage message="Fetching orders…" />;
  if (error) return <ErrorMessage message={error} onRetry={() => dispatch(fetchOrders({ page: 1 }))} />;
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Order History</h1>
          <p className="page-subtitle">{meta.total} orders placed</p>
        </div>
      </div>
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">Total Orders</span>
          <span className="stat-value">{meta.total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Page Revenue</span>
          <span className="stat-value">{revenueFormatted}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Showing</span>
          <span className="stat-value">{orders.length} orders</span>
        </div>
      </div>
      {loading && <div className="loading-bar" />}
      {orders.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <p>No orders yet. Place your first order!</p>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
      {meta.totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-secondary btn-sm"
            disabled={meta.page <= 1}
            onClick={() => handlePageChange(meta.page - 1)}
          >
            ← Prev
          </button>
          <span className="pagination-info">
            Page {meta.page} of {meta.totalPages}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            disabled={meta.page >= meta.totalPages}
            onClick={() => handlePageChange(meta.page + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
