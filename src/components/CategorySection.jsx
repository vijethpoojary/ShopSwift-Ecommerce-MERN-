import React from "react";
import { useNavigate } from "react-router-dom"; 
import ManCategory from "../assets/Images/man.png";
import WomanCategory from "../assets/Images/woman.png";
import KidCategory from "../assets/Images/kid.png";
import "../styles/categorySection.css"; 

const categories = [
  { title: "Men", imageUrl: ManCategory, gender: "Men" },
  { title: "Women", imageUrl: WomanCategory, gender: "Women" },
  { title: "Kids", imageUrl: KidCategory, gender: "Kids" },
];

const CategorySection = () => {
  const navigate = useNavigate(); 

  return (
    <div className="category-container">
      {categories.map((category, index) => (
        <div
          key={index}
          className="category-card"
          onClick={() => navigate(`/shop?gender=${encodeURIComponent(category.gender)}`)}
        >
          <img src={category.imageUrl} alt="" className="category-image" />
          <div className="category-overlay">
            <p className="category-title">{category.title}</p>
            <p className="category-view">View All</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategorySection;
