import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { createOrder, clearOrderError, clearLastCreated, selectOrderSubmitting, selectOrderSubmitError, selectLastCreated } from '../store/slices/orderSlice';
import { fetchProducts, selectProducts, selectProductLoading } from '../store/slices/productSlice';
import { useApp } from '../context/AppContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
export default function CreateOrderPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useApp();
  const products = useSelector(selectProducts);
  const pLoading = useSelector(selectProductLoading);
  const submitting = useSelector(selectOrderSubmitting);
  const submitError = useSelector(selectOrderSubmitError);
  const lastCreated = useSelector(selectLastCreated);
  const preselected = location.state?.selectedProduct;
  const [form, setForm] = useState({
    product_id: preselected?.id?.toString() || '',
    quantity: '1',
  });
  useEffect(() => {
    if (!products.length) dispatch(fetchProducts({ page: 1, limit: 100 }));
  }, [dispatch, products.length]);
  useEffect(() => {
    if (lastCreated) {
      addToast(`Order #${lastCreated.id} placed successfully! 🎉`, 'success');
      dispatch(clearLastCreated());
      dispatch(clearOrderError());
      navigate('/orders');
    }
  }, [lastCreated, addToast, navigate, dispatch]);
  useEffect(() => {
    return () => {
      dispatch(clearOrderError());
      dispatch(clearLastCreated());
    };
  }, [dispatch]);
  const handleChange = useCallback((e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }, []);
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    dispatch(createOrder({
      product_id: parseInt(form.product_id, 10),
      quantity: parseInt(form.quantity, 10),
    }));
  }, [dispatch, form]);
  const selectedProduct = products.find((p) => p.id === parseInt(form.product_id, 10));
  const estimatedTotal = selectedProduct
    ? (parseFloat(selectedProduct.price) * parseInt(form.quantity || 0, 10))
    : 0;
  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(estimatedTotal);
  const formattedUnitPrice = selectedProduct
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(selectedProduct.price)
    : '—';
  const qtyExceedsStock = selectedProduct && parseInt(form.quantity, 10) > selectedProduct.stock_quantity;
  return (
    <div className="page page-narrow">
      <div className="page-header">
        <div>
          <h1 className="page-title">Create New Order</h1>
          <p className="page-subtitle">Select a product and quantity to place your order</p>
        </div>
      </div>
      <div className="order-form-layout">
        <form className="order-form" onSubmit={handleSubmit} id="create-order-form">
          <div className="form-group">
            <label className="form-label" htmlFor="product_id">Select Product</label>
            {pLoading ? (
              <LoadingSpinner message="Loading products…" />
            ) : (
              <select
                id="product_id"
                name="product_id"
                className="form-select"
                value={form.product_id}
                onChange={handleChange}
                required
              >
                <option value="">— Choose a product —</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id} disabled={p.stock_quantity === 0}>
                    {p.name} — {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(p.price)}
                    {p.stock_quantity === 0 ? ' (Out of Stock)' : ` (${p.stock_quantity} left)`}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="quantity">
              Quantity
              {selectedProduct && (
                <span className="form-hint">Max: {selectedProduct.stock_quantity}</span>
              )}
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              className={`form-input ${qtyExceedsStock ? 'input-error' : ''}`}
              value={form.quantity}
              onChange={handleChange}
              min="1"
              max={selectedProduct?.stock_quantity || 9999}
              required
            />
            {qtyExceedsStock && (
              <p className="field-error">
                ⚠️ Quantity exceeds available stock ({selectedProduct.stock_quantity} units)
              </p>
            )}
          </div>
          {submitError && (
            <div className="alert alert-error">
              <span>❌</span> {submitError}
            </div>
          )}
          <button
            type="submit"
            id="submit-order-btn"
            className="btn btn-primary btn-full"
            disabled={submitting || !form.product_id || qtyExceedsStock}
          >
            {submitting ? 'Placing Order…' : 'Place Order'}
          </button>
        </form>
        {}
        <div className="order-summary-panel">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-row">
            <span>Product</span>
            <strong>{selectedProduct?.name || '—'}</strong>
          </div>
          <div className="summary-row">
            <span>Unit Price</span>
            <strong>{formattedUnitPrice}</strong>
          </div>
          <div className="summary-row">
            <span>Quantity</span>
            <strong>{form.quantity || 0}</strong>
          </div>
          <div className="summary-row">
            <span>Stock Available</span>
            <strong className={qtyExceedsStock ? 'text-error' : ''}>
              {selectedProduct?.stock_quantity ?? '—'}
            </strong>
          </div>
          <div className="summary-divider" />
          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>{selectedProduct ? formattedTotal : '—'}</strong>
          </div>
          <div className="summary-note">
            <span>🔒</span>
            <span>Stock is reserved atomically. Concurrent orders are handled safely.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
