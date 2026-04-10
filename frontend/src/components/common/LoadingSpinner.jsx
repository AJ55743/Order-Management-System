export default function LoadingSpinner({ message = 'Loading…', fullPage = false }) {
  if (fullPage) {
    return (
      <div className="spinner-overlay">
        <div className="spinner-box">
          <div className="spinner" />
          <p className="spinner-text">{message}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="spinner-inline">
      <div className="spinner" />
      <span>{message}</span>
    </div>
  );
}
