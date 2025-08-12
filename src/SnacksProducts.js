import React from 'react';
import './SnacksProducts.css';
import Catalogue1 from './Componenct/Catalogue1.jpg';
const products = [
    {
        id: 1,
        name: 'David Lawrence Tapered Linen Pant',
        price: '$62.00',
        status: 'Reduced to clear',
        img: Catalogue1,
    },
    {
        id: 2,
        name: 'Blue Illusion Tapered Linen Pant',
        price: '$99.99',
        status: 'Limited stock',
        img: Catalogue1,
    },
    {
        id: 3,
        name: 'Seed Heritage Linen Tie Up Pants',
        price: '$99.95',
        img: Catalogue1,
    },
    {
        id: 4,
        name: 'French Connection Linen Wide Leg Pant',
        price: '$99.99',
        status: 'Reduced to clear',
        img: Catalogue1,
    },
    {
        id: 5,
        name: 'French Connection French Linen Relaxed Pant',
        price: '$49.95',
        status: 'Reduced to clear',
        img: Catalogue1,
    },
    {
        id: 6,
        name: 'French Connection French Linen Relaxed Pant',
        price: '$49.95',
        rating: 5,
        img: Catalogue1,
    },
    {
        id: 7,
        name: 'Yarra Trail Wash Linen Cropped Pant',
        price: '$89.95',
        oldPrice: '$99.95',
        status: 'Limited stock',
        img: Catalogue1,
    },
    {
        id: 8,
        name: 'Yarra Trail Yoghurt Linen Cropped Pant',
        price: '$89.95',
        img: Catalogue1,
    },
    // Add more if needed
];

const SnacksProducts = () => {
    return (
        <div className="product-grid-container">
            <h2>Snacks Products</h2>
            <div className="grid">
                {products.map(product => (
                    <div key={product.id} className="card">
                        <img src={product.img} alt={product.name} className="product-image" />
                        {product.status && <span className="badge">{product.status}</span>}
                        <p className="product-name">{product.name}</p>
                        <div className="product-price">
                            {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                            <span>{product.price}</span>
                        </div>
                        {product.rating && <div className="stars">⭐⭐⭐⭐⭐</div>}
                        <button className="product-button1">Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SnacksProducts;
