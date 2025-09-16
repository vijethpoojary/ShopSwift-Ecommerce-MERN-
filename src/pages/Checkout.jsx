import React, { useState } from "react";
import Summary from "./Summary";
import Address from "./Address";
import Payment from "./Payment";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Checkout.css";

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;
  const fromCart = state?.fromCart; // <-- catch the fromCart flag
  const fromConfirmation = state?.fromConfirmation; // <-- add this line

  const [step, setStep] = useState("summary");
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    email: "",
    pincode: "",
    state: "",
    city: "",
    house: "",
    area: "",
    landmark: "",
  });

  if (!product) {
    return <h2>No product selected</h2>;
  }

  const goToNext = () => {
    if (step === "summary") setStep("address");
    else if (step === "address") setStep("payment");
  };

  const goToPrev = () => {
    if (step === "summary") {
      if (fromCart && fromConfirmation) {
        navigate("/cart", { state: { fromConfirmation: true, product } });
      } else if (fromCart) {
        navigate("/cart");
      } else {
        navigate(`/product/${product._id}`);
      }
    } else if (step === "address") {
      setStep("summary");
    } else if (step === "payment") {
      setStep("address");
    }
  };
  
  return (
    <div className="checkout-wrapper">
      <div className="checkout-box">
        {/* Top navigation */}
        <div className="checkout-header">
          <button className="back-button" onClick={goToPrev}>
            &larr;
          </button>
          <div className="checkout-steps">
            <span className={step === "summary" ? "active" : ""}>Summary</span>
            <span> &gt;&gt; </span>
            <span className={step === "address" ? "active" : ""}>Address</span>
            <span> &gt;&gt; </span>
            <span className={step === "payment" ? "active" : ""}>Payment</span>
          </div>
        </div>

        {/* Main content */}
        <div className="checkout-content">
          {/* Left side changing */}
          <div className="checkout-left">
            {step === "summary" && <Summary product={product} />}
            {step === "address" && <Address address={address} setAddress={setAddress} />}
            {step === "payment" && <Payment product={product} address={address} />}
          </div>

          {/* Right side order summary */}
          <div className="checkout-right">
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="checkout-product">
                <img src={`http://localhost:3001${product.image}`} alt={product.title} />
                <div>
                  <p>{product.title}</p>
                  <p>Price: ₹{product.price}</p>
                  <p>Qty: 1</p>
                </div>
              </div>
              <hr />
              <p>Delivery Charges: Free</p>
              <h4>Total Amount: ₹{product.price}</h4>
            </div>
          </div>
        </div>

        {/* Bottom continue button */}
        <div className="checkout-footer">
          <div className="product-price">
            <h3>₹ {product.price}</h3>
          </div>
          {step !== "payment" ? (
            <button onClick={goToNext}>Continue</button>
          ) : (
            <button onClick={() => alert("Order placed successfully!")}>Buy Now</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
