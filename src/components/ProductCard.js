function ProductCard({ name, price, category, image, onAddToCart }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '15px', width: '220px', textAlign: 'center' }}>
      <img src={image} alt={name} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px' }} />
      <h3>{name}</h3>
      <p>{category}</p>
      <p><b>₹{price.toLocaleString('en-IN')}</b></p>
      <button onClick={onAddToCart} style={{ backgroundColor: 'black', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;