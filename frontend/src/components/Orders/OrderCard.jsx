export default function OrderCard({ order }) {
  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
  }).format(order.total_price);
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium', timeStyle: 'short',
  }).format(new Date(order.created_at));
  const statusClass = order.status === 'completed' ? 'status-completed' : 'status-pending';
  return (
    <article className="order-card">
      <div className="order-card-top">
        <div className="order-id">
          <span className="order-label">Order</span>
          <span className="order-num">#{order.id}</span>
        </div>
        <span className={`status-badge ${statusClass}`}>{order.status}</span>
      </div>
      <div className="order-card-body">
        <p className="order-product">
          <span className="order-label">Product</span>
          <strong>{order.product_name}</strong>
        </p>
        <div className="order-details-row">
          <div className="order-detail">
            <span className="order-label">Qty</span>
            <span className="order-value">{order.quantity}</span>
          </div>
          <div className="order-detail">
            <span className="order-label">Unit Price</span>
            <span className="order-value">
              {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })
                .format(order.unit_price || order.total_price / order.quantity)}
            </span>
          </div>
          <div className="order-detail">
            <span className="order-label">Total</span>
            <span className="order-value order-total">{formattedTotal}</span>
          </div>
        </div>
      </div>
      <div className="order-card-footer">
        <span className="order-date">🕐 {formattedDate}</span>
      </div>
    </article>
  );
}
