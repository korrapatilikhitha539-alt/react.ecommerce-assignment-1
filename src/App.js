import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const handleAddToCart = (qty = 1) => {
    setCartCount(cartCount + qty);
  };

  return (
    <div>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Products onAddToCart={handleAddToCart} />} />
        <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
        <Route path="/products/:id" element={<ProductDetails onAddToCart={handleAddToCart} />} />
        <Route path="/cart" element={<h2 style={{ textAlign: "center" }}>Shopping Cart</h2>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;