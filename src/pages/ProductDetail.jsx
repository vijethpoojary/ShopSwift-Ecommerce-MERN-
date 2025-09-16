import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/ProductDetail.css";
import { FaArrowLeft } from "react-icons/fa";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  // Function to handle "Add to Cart"
  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await axios.post(
        "http://localhost:3001/cart/add",
        { productId: product._id },
        { withCredentials: true }
      );
      navigate("/cart-confirmation", { state: { product } }); // ✅ Navigate to confirmation page
    } catch (error) {
      alert("Please log in to add items to cart.");
      console.error("Add to cart error:", error);
    }
  };
  

  // Function to handle "Buy Now"
  const handleBuyNow = () => {
    navigate("/checkout", { state: { product } }); // Pass product data to checkout
  };

  useEffect(() => {
    axios
      .get(`http://localhost:3001/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
      });
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="product-detail-container">
      <div className="image-section">
        <button className="back-button" onClick={() => navigate("/shop")}>
          &larr;
        </button>
        <img
          src={`http://localhost:3001${product.image}`}
          alt={product.name}
          className="product-image"
        />
      </div>
  
      <div className="product-info">
        <h2 className="product-title">{product.name}</h2>
        <p className="product-brand">
          by <strong>{product.brand}</strong>
        </p>
        <p className="product-description">
          <b>{product.description}</b>
        </p>
        <h3 className="product-price">Price: ₹{product.price}</h3>
  
        <div className="button-group">
          <button className="buy-now" onClick={handleBuyNow}>
            Buy Now
          </button>
          <button className="add-to-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
  
        <div className="product-extra-info">
          <p>
            <strong>Category:</strong> {product.category}
          </p>
        </div>
      </div>
    </div>
  );
  
};

export default ProductDetail;
