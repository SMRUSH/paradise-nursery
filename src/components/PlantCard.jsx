import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const PlantCard = ({ plant }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="plant-card">
      <img src={plant.img} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price.toFixed(2)}</p>
      <button onClick={() => addToCart(plant)}>Add to Cart</button>
    </div>
  );
};

export default PlantCard;
