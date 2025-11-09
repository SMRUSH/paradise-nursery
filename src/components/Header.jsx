import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Header = ({ className }) => {
  const { totalItems } = useContext(CartContext);

  return (
    <header className={`header ${className}`}>
      <div className="logo">
        <Link to="/">Paradise Nursery</Link>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>
    </header>
  );
};

export default Header;
