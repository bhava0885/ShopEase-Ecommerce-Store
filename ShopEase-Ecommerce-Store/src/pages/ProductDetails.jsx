import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import Rating from "../components/Rating.jsx";
import { ArrowLeftIcon, CartIcon } from "../components/Icons.jsx";

function ProductDetails() {
  const { id } = useParams(); // reads :id from the URL
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Fetch the single product whenever the id in the URL changes
  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setQuantity(1);
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) throw new Error("Server error");
        const text = await response.text();
        // The API returns an empty body for ids that do not exist
        const data = text ? JSON.parse(text) : null;
        if (!data || !data.id) throw new Error("Not found");
        if (!ignore) setProduct(data);
      } catch {
        if (!ignore) setError("We couldn't find this product. It may not exist or the connection failed.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProduct();
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <div className="container section"><Loader /></div>;

  if (error) {
    return (
      <div className="container section">
        <div className="state-box">
          <div className="state-emoji">😕</div>
          <h3>Product unavailable</h3>
          <p>{error}</p>
          <Link to="/products" className="btn btn-primary">Back to Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <button className="back-link" onClick={() => navigate("/products")}>
        <ArrowLeftIcon /> Back to Shopping
      </button>

      <div className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="category-pill static">{product.category}</span>
          <h1>{product.title}</h1>
          <Rating rate={product.rating.rate} count={product.rating.count} />
          <p className="details-price">${product.price.toFixed(2)}</p>
          <p className="details-desc">{product.description}</p>

          <div className="qty-row">
            <span>Quantity</span>
            <div className="qty-control">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div className="details-actions">
            <button className="btn btn-accent btn-lg" onClick={() => addToCart(product, quantity)}>
              <CartIcon /> Add to Cart · ${(product.price * quantity).toFixed(2)}
            </button>
            <Link to="/cart" className="btn btn-outline btn-lg">Go to Cart</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
