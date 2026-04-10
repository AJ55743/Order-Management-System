import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
function StockBadge({ qty }) {
  if (qty === 0) return <span className="badge badge-out">Out of Stock</span>;
  if (qty <= 5)  return <span className="badge badge-low">Low Stock ({qty})</span>;
  return <span className="badge badge-ok">In Stock ({qty})</span>;
}
export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const handleOrder = useCallback(() => {
    navigate('/create', { state: { selectedProduct: product } });
  }, [product, navigate]);
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(product.price);
  return (
    <article className="product-card">
      <div className="product-card-header">
        <div className="product-icon">
          {product.name.charAt(0).toUpperCase()}
        </div>
        <StockBadge qty={product.stock_quantity} />
      </div>
      <div className="product-card-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formattedPrice}</p>
        <p className="product-stock-qty">
          Stock: <strong>{product.stock_quantity}</strong> units
        </p>
      </div>
      <div className="product-card-footer">
        <button
          className="btn btn-primary btn-sm"
          onClick={handleOrder}
          disabled={product.stock_quantity === 0}
          id={`order-btn-${product.id}`}
        >
          {product.stock_quantity === 0 ? 'Unavailable' : 'Order Now'}
        </button>
      </div>
    </article>
  );
}
