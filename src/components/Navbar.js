function Navbar({ cartCount }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#222', color: 'white' }}>
      <h2 style={{ margin: 0 }}>MyStore</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <span>Home</span>
        <span>Products</span>
        <span>Cart ({cartCount})</span>
      </div>
    </div>
  );
}

export default Navbar;