import { NavLink } from "react-router-dom";
import "../styles/navbar.scss";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { cartProducts } = useSelector((state) => state.cart);
  const totalCartItems = Object.values(cartProducts).reduce(
    (total, quantity) => total + quantity,
    0
  );
  return (
    <nav className="navbar">
      <NavLink to="/" end>
        <i className="bi bi-shop-window">
          <span className="logo-text">Abhiman's OLO</span>
        </i>
      </NavLink>

      <NavLink
        to="/cart"
        title="cart"
        className={({ isActive }) => `${isActive && "selected"}`}
      >
        <i className="bi bi-cart3" />
        {totalCartItems > 0 && (
          <sup className="cart-number">{totalCartItems}</sup>
        )}
      </NavLink>

      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "selected" : "")}
        title="products"
        end
      >
        <i className="bi bi-grid" />
      </NavLink>
    </nav>
  );
};

export default Navbar;
