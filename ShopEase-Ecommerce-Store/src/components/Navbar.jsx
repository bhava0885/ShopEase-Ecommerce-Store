import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import logo from "../assets/logo.svg";
import { CartIcon, MenuIcon, CloseIcon } from "./Icons.jsx";

function Navbar() {
  const { getCartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false); // controls the mobile menu
  const count = getCartCount();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src={logo} alt="" width="36" height="36" />
          <span>Shop<b>Ease</b></span>
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
          <NavLink to="/cart" onClick={closeMenu}>Cart</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="cart-link" aria-label={`Cart with ${count} items`} onClick={closeMenu}>
            <CartIcon />
            {count > 0 && <span className="cart-badge" key={count}>{count}</span>}
          </Link>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
