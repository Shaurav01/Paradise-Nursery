import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './CartContext';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import ProductListing from './pages/ProductListing';
import ShoppingCart from './pages/ShoppingCart';
import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/products"
            element={
              <>
                <Header />
                <ProductListing />
              </>
            }
          />
          <Route
            path="/cart"
            element={
              <>
                <Header />
                <ShoppingCart />
              </>
            }
          />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
