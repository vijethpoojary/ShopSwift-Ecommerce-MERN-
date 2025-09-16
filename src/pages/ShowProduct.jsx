import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import "../ProductStyles/ShowProduct.css"; 
const ShowProduct = () => {
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://4bbf44005d4c.ngrok-free.app/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="product-container">
      <BackButton />
      <h1>Product Details</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="product-card">
          {product.image ? (
            <img
              src={`http://localhost:3001${product.image}`}
              alt={product.name}
              className="product-image"
            />
          ) : (
            <div className="no-image">No Image Available</div>
          )}

          <div className="product-info">
            <p><strong>Product ID:</strong> {product._id || "N/A"}</p>
            <p><strong>Name:</strong> {product.name || "N/A"}</p>
            <p><strong>Price:</strong> ₹{product.price || "N/A"}</p>
            <p><strong>Description:</strong> {product.description || "N/A"}</p>
            <p><strong>Category:</strong> {product.category || "N/A"}</p>
            <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
            <p><strong>Gender:</strong> {product.gender || "N/A"}</p>
            <p><strong>Created At:</strong> {product.createdAt ? new Date(product.createdAt).toLocaleString() : "N/A"}</p>
            <p><strong>Last Updated:</strong> {product.updatedAt ? new Date(product.updatedAt).toLocaleString() : "N/A"}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowProduct;
