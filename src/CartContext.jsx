import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (plant) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === plant.id);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...plant, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    const updateQuantity = (id, amount) => {
        setCartItems((prevItems) => {
            return prevItems.map((item) => {
                if (item.id === id) {
                    const newQuantity = Math.max(0, item.quantity + amount);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }).filter((item) => item.quantity > 0);
        });
    };

    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, totalQuantity, totalAmount }}>
            {children}
        </CartContext.Provider>
    );
};
