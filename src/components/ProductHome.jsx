import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineAddBox, MdOutlineDelete } from "react-icons/md";
import Spinner from "./Spinner";
import "../ProductStyles/ProductHome.css";

const ProductHome = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:3001/products")
      .then((response) => {
        setProducts(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>Products List</h1>
        <Link to="/products/create">
          <MdOutlineAddBox className="add-icon" />
        </Link>
      </div>
      {loading ? (
        <Spinner />
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Gender</th>
              <th>Image</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product._id}>
                <td>{index + 1}</td>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.description}</td>
                <td>{product.category}</td>
                <td>{product.brand}</td>
                <td>{product.gender}</td>
                <td>
                  {product.image && (
                    <img
                      src={`http://localhost:3001${product.image}`}
                      alt={product.name}
                      className="product-img"
                    />
                  )}
                </td>
                <td>
                  <div className="icons">
                    <Link to={`/products/details/${product._id}`}>
                      <BsInfoCircle className="info-icon" />
                    </Link>
                    <Link to={`/products/edit/${product._id}`}>
                      <AiOutlineEdit className="edit-icon" />
                    </Link>
                    <Link to={`/products/delete/${product._id}`}>
                      <MdOutlineDelete className="delete-icon" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductHome;
