import Header from "../components/Header";
import PlantCard from "../components/PlantCard";

const productsData = [
  { id: 1, name: "Aloe Vera", price: 10, img: "/images/plant1.png" },
  { id: 2, name: "Peace Lily", price: 15, img: "/images/plant2.png" },
  { id: 3, name: "Snake Plant", price: 12, img: "/images/plant3.png" },
  { id: 4, name: "Fiddle Leaf Fig", price: 20, img: "/images/plant4.png" },
  { id: 5, name: "Spider Plant", price: 8, img: "/images/plant5.png" },
  { id: 6, name: "Pothos", price: 9, img: "/images/plant6.png" },
];

const ProductPage = ({ addToCart }) => {
  return (
    <div>
      <Header />
      <h2 style={{ textAlign: "center", paddingTop: "20px", fontSize: "30px" }}>
        Our Plants
      </h2>
      <div className="product-grid">
        {productsData.map((plant) => (
          <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
