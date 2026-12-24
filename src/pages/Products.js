import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ onAddToCart }) {
  return (
    <div>
      <h2 style={{ paddingLeft: "20px" }}>All Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            description={product.description}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;