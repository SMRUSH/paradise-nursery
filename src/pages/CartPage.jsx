import { useContext } from "react";
import Header from "../components/Header";
import CartItem from "../components/CartItem";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cartItems, totalItems, totalCost } = useContext(CartContext);

  return (
    <div>
      <Header />
      <h2>Shopping Cart</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Cost: ${totalCost.toFixed(2)}</p>
      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>
      <button>Checkout</button>
      <div className="cart-items">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default CartPage;
