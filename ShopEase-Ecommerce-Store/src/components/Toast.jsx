import { useCart } from "../context/CartContext.jsx";

// Small popup that appears when something is added to the cart
function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="toast" key={toast.id} role="status">
      ✓ {toast.text}
    </div>
  );
}

export default Toast;
