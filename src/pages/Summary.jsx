import React from "react";

const Summary = ({ product, onContinue }) => (
  <div className="checkout-step">
    <h2>Product Summary</h2>
    <div className="checkout-product">
      <img src={`http://localhost:3001${product.image}`} alt={product.name} />
      <div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <h4>Price: ₹{product.price}</h4>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Brand:</strong> {product.brand}</p>
      </div>
    </div>
    <div className="checkout-footer">
      <h3>Total: ₹{product.price}</h3>
    </div>
  </div>
);

export default Summary;
