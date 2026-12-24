import { Link } from "react-router-dom";

function ProductCard({ id, name, price, category, image, description, onAddToCart }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '15px', width: '220px', textAlign: 'center' }}>
      <img src={image} alt={name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
      <h3>{name}</h3>
      <p>{category}</p>
      <p><b>₹{price.toLocaleString('en-IN')}</b></p>
      <p>{description}</p>
      <Link to={`/products/${id}`}>
        <button style={{ backgroundColor: 'white', color: 'black', padding: '10px 20px', border: '1px solid black', borderRadius: '5px', marginRight: '8px', cursor: 'pointer' }}>View Details</button>
      </Link>
      <button onClick={onAddToCart} style={{ backgroundColor: 'black', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;