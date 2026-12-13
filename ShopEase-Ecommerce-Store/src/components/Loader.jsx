// Two loading styles: "grid" shows skeleton product cards, "spinner" shows a spinning ring
function Loader({ variant = "spinner", count = 8 }) {
  if (variant === "grid") {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: count }, (_, index) => (
          <div className="product-card skeleton-card" key={index}>
            <div className="skeleton skeleton-img" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="loader-wrap" role="status">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

export default Loader;
