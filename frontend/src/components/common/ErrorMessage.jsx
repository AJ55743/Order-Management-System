export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card">
      <span className="error-icon">⚠️</span>
      <p className="error-text">{message || 'Something went wrong.'}</p>
      {onRetry && (
        <button className="btn btn-secondary" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
