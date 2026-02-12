import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import CartItem from '../components/CartItem';
import './ShoppingCart.css';

const ShoppingCart = () => {
    const { cartItems, totalQuantity, totalAmount } = useCart();

    return (
        <div className="shopping-cart-page">
            <h2 className="cart-title">Your Cart</h2>
            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>
                    <Link to="/products">
                        <button className="continue-shopping-btn">Start Shopping</button>
                    </Link>
                </div>
            ) : (
                <>
                    <div className="cart-items-container">
                        {cartItems.map(item => (
                            <CartItem key={item.id} item={item} />
                        ))}
                    </div>
                    <div className="cart-summary">
                        <p className="summary-text">Total Plants: <span>{totalQuantity}</span></p>
                        <p className="summary-text">Total Cost: <span>${totalAmount}</span></p>
                        <div className="cart-actions">
                            <button className="checkout-btn" onClick={() => alert('Coming Soon!')}>Checkout</button>
                            <Link to="/products">
                                <button className="continue-shopping-btn">Continue Shopping</button>
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ShoppingCart;
