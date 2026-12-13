import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Rating from "./Rating.jsx";
import { CartIcon } from "./Icons.jsx";

// Receives one product through props and displays it
function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="card-image">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="category-pill">{product.category}</span>
      </Link>
      <div className="card-body">
        <h3 className="card-title" title={product.title}>{product.title}</h3>
        <Rating rate={product.rating.rate} count={product.rating.count} />
        <p className="card-price">${product.price.toFixed(2)}</p>
        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline">View Details</Link>
          <button className="btn btn-accent" onClick={() => addToCart(product)}>
            <CartIcon /> Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
