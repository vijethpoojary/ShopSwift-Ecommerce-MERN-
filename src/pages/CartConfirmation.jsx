import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/CartConfirmation.css";

const CartConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;

  if (!product) {
    return <h2>No product data available.</h2>;
  }

  // Function to navigate to the product page
  const handleBackButtonClick = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <div className="cart-confirmation">
      <div className="confirmation-container">
        <div className="header">
          <button className="back-button" onClick={handleBackButtonClick}>
            &larr; 
          </button>
          <h2>Item Added to Cart</h2>
        </div>
        <div className="product-details">
          <img src={`http://localhost:3001${product.image}`} alt={product.name} />
          <div>
            <h3>{product.name}</h3>
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Price:</strong> ₹{product.price}</p>
            <p><strong>Description:</strong> {product.description}</p>
          </div>
        </div>
        <button onClick={() => navigate("/cart", { state: { fromConfirmation: true, product } })}>
  View Cart
</button>

      </div>
    </div>
  );
};

export default CartConfirmation;
