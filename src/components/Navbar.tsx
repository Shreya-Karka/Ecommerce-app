import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { cartItems } = useCart();
  const location = useLocation();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">🛍️</span>
        <span className="logo-text">MyStore</span>
      </Link>

      <ul className="menu">
        <li>
          <Link to="/" className={isActive("/") ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            className={isActive("/products") ? "active" : ""}
          >
            Products
          </Link>
        </li>
        <li>
          <Link
            to="/cart"
            className={`cart-link ${isActive("/cart") ? "active" : ""}`}
          >
            <span>Cart</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
