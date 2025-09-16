import React, { useState } from "react";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../ProductStyles/DeleteProduct.css"; 

const DeleteProduct = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const handleDeleteProduct = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:3001/${id}`)
      .then(() => {
        setLoading(false);
        navigate("/productHome");
      })
      .catch((error) => {
        setLoading(false);
        alert("An error happened. Please check the console");
        console.log(error);
      });
  };

  return (
    <div className="container">
      <BackButton />
      <h1>Delete Product</h1>
      {loading && <Spinner />}

      <div className="delete-box">
        <h3>Are you sure you want to delete this product?</h3>
        <button className="delete-button" onClick={handleDeleteProduct}>
          Yes, Delete it
        </button>
      </div>
    </div>
  );
};

export default DeleteProduct;
