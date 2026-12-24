import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#222', color: 'white' }}>
      <h2 style={{ margin: 0 }}>MyStore</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Products</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart ({cartCount})</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
        <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
      </div>
    </div>
  );
}

export default Navbar;