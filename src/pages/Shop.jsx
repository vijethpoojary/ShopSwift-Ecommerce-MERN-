import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "../styles/Shop.css";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Shop = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();


  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search");
    const category = params.get("category");
    const gender = params.get("gender");    


    const queryParams = {};
    if (search) queryParams.search = search;
    if (category) queryParams.category = category;
    if (gender) queryParams.gender = gender;

    axios.get("http://localhost:3001/products", { params: queryParams })
      .then(response => {
        setProducts(response.data.data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });

  }, [location.search]); 

  return (
    <div className="shop-container">
      <button className="back-button" onClick={() => navigate("/")}>
          &larr;
        </button>
      <h2 className="shop-title">Shop</h2>
      <div className="shop-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Shop;
