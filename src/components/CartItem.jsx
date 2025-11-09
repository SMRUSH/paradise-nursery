import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <h4>{item.name}</h4>
      <p>Unit Price: ${item.price.toFixed(2)}</p>
      <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
      <div>
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity === 1}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
          +
        </button>
        <button onClick={() => removeFromCart(item.id)}>Delete</button>
      </div>
    </div>
  );
};

export default CartItem;
