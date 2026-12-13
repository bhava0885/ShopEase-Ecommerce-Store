import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { ArrowLeftIcon, BagIcon, TrashIcon } from "../components/Icons.jsx";

function Cart() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, getCartCount, getCartTotal } = useCart();

  // Conditional rendering: show a friendly message when the cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="container section">
        <div className="state-box empty-cart">
          <div className="empty-icon"><BagIcon /></div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Explore our products and find something you love.</p>
          <Link to="/products" className="btn btn-accent btn-lg">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const total = getCartTotal();

  return (
    <div className="container section">
      <div className="section-head">
        <h2>Shopping Cart</h2>
        <span className="result-count">{getCartCount()} items</span>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-img">
                <img src={item.image} alt={item.title} />
              </Link>
              <div className="cart-info">
                <Link to={`/product/${item.id}`} className="cart-title">{item.title}</Link>
                <span className="cart-unit">${item.price.toFixed(2)} each</span>
                <div className="qty-control small">
                  <button onClick={() => decreaseQuantity(item.id)} disabled={item.quantity === 1} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="cart-right">
                <strong className="cart-subtotal">${(item.price * item.quantity).toFixed(2)}</strong>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}>
                  <TrashIcon /> Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-footer-actions">
            <Link to="/products" className="btn btn-outline"><ArrowLeftIcon /> Continue Shopping</Link>
            <button className="btn btn-ghost" onClick={clearCart}>Clear Cart</button>
          </div>
        </div>

        <aside className="summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Items ({getCartCount()})</span><span>${total.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span className="free">Free</span></div>
          <div className="summary-row total"><span>Grand Total</span><span>${total.toFixed(2)}</span></div>
          <p className="summary-note">Taxes are calculated at checkout. This is a demo store, so no payment is taken.</p>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
