import React from 'react';
import { Link } from 'react-router-dom';
import landingImage from '../assets/landing.png';
import './LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page" style={{ backgroundImage: `url(${landingImage})` }}>
            <div className="overlay">
                <div className="content">
                    <h1>Paradise Nursery</h1>
                    <p>
                        Welcome to Paradise Nursery, your one-stop destination for bringing nature into your home.
                        We offer a curated selection of lush, healthy houseplants to purify your air and uplift your spirit.
                        Green your space, green your life.
                    </p>
                    <Link to="/products">
                        <button className="get-started-btn">Get Started</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
