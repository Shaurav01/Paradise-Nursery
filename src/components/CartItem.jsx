import React from 'react';
import { useCart } from '../CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    const handleIncrease = () => {
        updateQuantity(item.id, 1);
    };

    const handleDecrease = () => {
        updateQuantity(item.id, -1);
    };

    const handleRemove = () => {
        removeFromCart(item.id);
    };

    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p className="cart-item-price">${item.price}</p>
            </div>
            <div className="cart-item-quantity">
                <button onClick={handleDecrease}>-</button>
                <span>{item.quantity}</span>
                <button onClick={handleIncrease}>+</button>
            </div>
            <div className="cart-item-total">
                ${item.price * item.quantity}
            </div>
            <button className="delete-btn" onClick={handleRemove}>Delete</button>
        </div>
    );
};

export default CartItem;
