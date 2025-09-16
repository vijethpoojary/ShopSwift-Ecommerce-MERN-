import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/cart.css";
import emptyCartImage from "../assets/Images/emptyCart-Photoroom.png";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
const fromConfirmation = location.state?.fromConfirmation;
const product = location.state?.product;


  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:3001/cart", { withCredentials: true });
      setCartItems(res.data.items);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const updateQuantity = async (productId, action) => {
    try {
      setLoading(true);
      await axios.put(
        `http://localhost:3001/cart/update/${productId}`,
        { action },
        { withCredentials: true }
      );
      await fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:3001/cart/remove/${productId}`, {
        withCredentials: true,
      });
      await fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const grandTotal = cartItems.reduce((total, item) => {
    if (item && item.productId && item.productId.price != null) {
      return total + item.quantity * item.productId.price;
    }
    return total;
  }, 0);
 
  return (
    <div className="cart-container">
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <img src={emptyCartImage} alt="Empty Cart" className="empty-cart-img" />
          <h3>Your cart is empty</h3>
        </div>
      ) : (
        <div className="cart-items">
         <div className="cart-header">
  {fromConfirmation ? (
    <h2 className="cart-back-heading">
      <span className="back-arrow" onClick={() => navigate("/cart-confirmation", { state: { product } })}>
        &larr;
      </span>{" "}
      Your Cart
    </h2>
  ) : (
    <h2>Your Cart</h2>
  )}
</div>



          {cartItems.map(({ productId, quantity }) =>
            productId ? (
              <div className="cart-item" key={productId._id}>
                <div className="cart-item-info">
                  <img
                    src={`http://localhost:3001${productId.image}`}
                    alt={productId.name}
                    className="cart-item-image clickable"
                    onClick={() => navigate(`/product/${productId._id}`)}
                  />
                  <div className="cart-item-details" onClick={() => navigate(`/product/${productId._id}`)}>
                    <h3>{productId.name}</h3>
                    <p>
                      <strong>Price:</strong> ${productId.price.toFixed(2)}
                    </p>
                    <p>
                      <strong>Quantity:</strong> {quantity}
                    </p>
                    <p>
                      <strong>Total:</strong> ${(productId.price * quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="quantity-controlsd">
                  <button onClick={() => updateQuantity(productId._id, "decrease")} disabled={loading || quantity <= 1}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => updateQuantity(productId._id, "increase")} disabled={loading}>+</button>
                </div>

                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(productId._id)}
                  disabled={loading}
                >
                  {loading ? "Removing..." : "Remove"}
                </button>

                <button
  className="proceed-btn"
  onClick={() =>
    navigate("/checkout", {
      state: {
        product: productId,
        fromCart: true,
        fromConfirmation,
      },
    })
  }
  
  disabled={loading}
>
  Proceed to Checkout
</button>



              </div>
            ) : null
          )}

          <div className="cart-total">
            <h3>Grand Total: ${grandTotal.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
