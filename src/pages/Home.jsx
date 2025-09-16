import React, { useEffect, useState } from "react";
import "../styles/home.css"; 
import InfoSec from "../components/InfoSec";
import axios from 'axios';
import CategorySection from "../components/CategorySection";
import ProductCard from "../components/ProductCard";
import Shop from "./Shop";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import HeroImage1 from "../assets/Images/hero-page.png";
import HeroImage2 from "../assets/Images/Electronic1.png";
import HeroImage3 from "../assets/Images/shirts.png";
import { useNavigate } from "react-router-dom";

const Categories = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Beauty",
  "Sports",
  "Automative",
];

const heroSlides = [
  {
    image: HeroImage1,
    title: "Welcome to Shopswfit chinchu madam ,Bodainav dethonle dharmogu",
    subtitle: "Best Deals Await You!",
    description: "Find the latest trends and best prices.",
  },
  {
    image: HeroImage2,
    title: "Electronic Deals",
    subtitle: "Top-Quality Electronics",
    description: "Get the best gadgets at unbeatable prices.",
  },
  {
    image: HeroImage3,
    title: "Explore Our Collection",
    subtitle: "Shop from Thousands of Products",
    description: "Great discounts on fashion, tech, and more.",
  }
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get('http://localhost:3001/products')
      .then(response => {
        setProducts(response.data.data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      <div className="home-container">
        <div className="home-wrapper">
          <div className="categories-container">
            <div className="categories-title">SHOP BY CATEGORIES</div>
            <ul className="categories-list">
  {Categories.map((category, index) => (
    <li key={index} className="category-item" onClick={() => navigate(`/shop?category=${encodeURIComponent(category)}`)}>
      <div className="category-dot"></div>
      {category}
    </li>
  ))}
</ul>

          </div>

          <div className="hero-section">
            <button className="arrow left-arrow" onClick={prevSlide}>
              <FaArrowLeft />
            </button>
            <img
              src={heroSlides[currentSlide].image}
              alt="Hero"
              className="hero-image"
            />
            <button className="arrow right-arrow" onClick={nextSlide}>
              <FaArrowRight />
            </button>

            <div className="hero-text">
              <p className="hero-subtitle">{heroSlides[currentSlide].subtitle}</p>
              <h2 className="hero-title">{heroSlides[currentSlide].title}</h2>
              <p className="hero-description">{heroSlides[currentSlide].description}</p>
              <button className="shop-now-btn" onClick={() => navigate('/shop')}>
  SHOP NOW
</button>
            </div>
          </div>
        </div>

        <InfoSec />
        <CategorySection />

        <div className="grid-container">
        <hr style={{ width: "100vw", marginLeft: "calc(-50vw + 50%)", borderTop: "1px solid #ccc" }} />
        <h2 className="title">Top Products</h2>
          {products.length > 0 ? (
            <div className="product-grid">
            {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: "center", marginTop: "20px" }}>Loading products...</p>
          )}

        </div>
        <hr style={{ width: "100vw", marginLeft: "calc(-50vw + 50%)", borderTop: "1px solid #ccc", marginTop: "20px",  }} />

      </div>
    </div>
  );
};

export default Home;
