import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4 className="footer-logo">Shop<b>Ease</b></h4>
          <p>Quality products, honest prices and a shopping experience you will enjoy.</p>
        </div>
        <div>
          <h5>Shop</h5>
          <Link to="/products">All Products</Link>
          <Link to="/cart">Your Cart</Link>
        </div>
        <div>
          <h5>Help</h5>
          <span>Shipping &amp; Delivery</span>
          <span>Returns &amp; Refunds</span>
          <span>Contact Us</span>
        </div>
        <div>
          <h5>Built With</h5>
          <span>React + Vite</span>
          <span>Fake Store API</span>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} ShopEase. A college project built with React.</div>
    </footer>
  );
}

export default Footer;
