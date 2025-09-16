import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const handleCardClick = () => navigate(`/product/${product._id}`);

    return (
        <div className="product-card" onClick={handleCardClick}>
            <div className="product-image-container">
                <img
                    src={`http://localhost:3001${product.image}`}
                    alt={product.name}
                    className="product-image"
                />
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <div className="product-rating">
                    {[...Array(4)].map((_, i) => (
                        <FaStar key={i} className="star-icon" />
                    ))}
                </div>
                <div className="product-price-section">
                    <span className="product-old-price">Rs {Math.floor(product.price * 1.5)}</span>
                    <span className="product-new-price">Rs {product.price}</span>
                    <span className="product-discount">({Math.floor(100 - (product.price / (product.price * 1.5)) * 100)}% OFF)</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
