import React from 'react';
import { plants } from '../data/plants';
import ProductCard from '../components/ProductCard';
import './ProductListing.css';

const ProductListing = () => {
    const categories = [...new Set(plants.map(plant => plant.category))];

    return (
        <div className="product-listing-page">
            {categories.map(category => (
                <div key={category} className="category-section">
                    <h2 className="category-title">{category} Plants</h2>
                    <div className="product-grid">
                        {plants
                            .filter(plant => plant.category === category)
                            .map(plant => (
                                <ProductCard key={plant.id} plant={plant} />
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductListing;
