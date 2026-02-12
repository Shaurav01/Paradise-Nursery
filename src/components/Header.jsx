import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import './Header.css';

const Header = () => {
    const { totalQuantity } = useCart();

    return (
        <header className="header">
            <div className="logo">
                <Link to="/">Paradise Nursery</Link>
            </div>
            <nav>
                <Link to="/products" className="nav-link">Plants</Link>
                <Link to="/cart" className="nav-link cart-link">
                    <div className="cart-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-shopping-cart">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
                    </div>
                </Link>
            </nav>
        </header>
    );
};

export default Header;
