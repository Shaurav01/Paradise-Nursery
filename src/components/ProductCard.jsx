import React from 'react';
import { useCart } from '../CartContext';
import './ProductCard.css';

const ProductCard = ({ plant }) => {
    const { addToCart, cartItems } = useCart();

    const isInCart = cartItems.some(item => item.id === plant.id);

    const handleAddToCart = () => {
        addToCart(plant);
    };

    return (
        <div className="product-card">
            <div className="image-container">
                <img src={plant.image} alt={plant.name} />
            </div>
            <div className="card-details">
                <h3>{plant.name}</h3>
                <p className="price">${plant.price}</p>
                <p className="description">{plant.description}</p>
                <button
                    className={`add-to-cart-btn ${isInCart ? 'added' : ''}`}
                    onClick={handleAddToCart}
                    disabled={isInCart}
                >
                    {isInCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
