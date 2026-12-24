import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "30px" }}>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products"><button>Back to Products</button></Link>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "20px", width: "400px", margin: "20px auto", textAlign: "center" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px" }} />
      <h2>{product.name}</h2>
      <p>{product.category}</p>
      <p><b>₹{product.price.toLocaleString('en-IN')}</b></p>
      <p>{product.description}</p>
      <p>Quantity:</p>
      <button onClick={() => { if (quantity > 1) setQuantity(quantity - 1) }} style={{ padding: "8px 15px" }}>-</button>
      <span style={{ margin: "0 12px" }}>{quantity}</span>
      <button onClick={() => setQuantity(quantity + 1)} style={{ padding: "8px 15px" }}>+</button>
      <br /><br />
      <button onClick={() => onAddToCart(quantity)} style={{ backgroundColor: "black", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer" }}>Add to Cart</button>
      <br /><br />
      <Link to="/products">Back to Products</Link>
    </div>
  );
}

export default ProductDetails;