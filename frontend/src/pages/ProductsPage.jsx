import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  selectProducts, selectProductMeta,
  selectProductLoading, selectProductError,
} from '../store/slices/productSlice';
import useProductStats from '../hooks/useProductStats';
import ProductCard from '../components/Products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
export default function ProductsPage() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const meta     = useSelector(selectProductMeta);
  const loading  = useSelector(selectProductLoading);
  const error    = useSelector(selectProductError);
  const stats = useProductStats(products);
  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 12 }));
  }, [dispatch]);
  const handlePageChange = (page) => {
    dispatch(fetchProducts({ page, limit: meta.limit }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const totalValueFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(stats.totalValue);
  const avgPriceFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(stats.avgPrice);
  if (loading && !products.length) return <LoadingSpinner fullPage message="Fetching products…" />;
  if (error) return <ErrorMessage message={error} onRetry={() => dispatch(fetchProducts({ page: 1 }))} />;
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Product Catalog</h1>
          <p className="page-subtitle">{meta.total} products available</p>
        </div>
      </div>
      {}
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{stats.totalProducts}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Inventory Value</span>
          <span className="stat-value">{totalValueFormatted}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Avg Price</span>
          <span className="stat-value">{avgPriceFormatted}</span>
        </div>
        <div className="stat-card stat-card-warn">
          <span className="stat-label">Low Stock Items</span>
          <span className="stat-value">{stats.lowStockCount}</span>
        </div>
      </div>
      {loading && <div className="loading-bar" />}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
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
