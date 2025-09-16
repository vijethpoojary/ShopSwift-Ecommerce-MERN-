import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import SnapdealLogo from "../assets/Images/shopswift2.png";
import "./Navbar.css";


axios.defaults.withCredentials = true;

const Navbar = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [userName, setUserName] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const inputRef = useRef();
  const popupRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3001/auth/user")
      .then(response => {
        setIsLoggedIn(true);
        setIsAdmin(response.data.isAdmin);
        setUserName(response.data.userName);
      })
      .catch(() => {
        setIsLoggedIn(false);
        setIsAdmin(false);
        setUserName("");
      });
  }, []);

  useEffect(() => {
    axios.get("http://localhost:3001/check-auth")
      .then(response => {
        if (response.data.isAdmin !== undefined) {
          setIsAdmin(response.data.isAdmin);
          setIsLoggedIn(true);
        } else {
          setIsAdmin(false);
          setIsLoggedIn(false);
        }
      })
      .catch(() => {
        setIsAdmin(false);
        setIsLoggedIn(false);
      });
  }, []);

  const handleLogout = () => {
    axios.post("http://localhost:3001/logout")
      .then(() => {
        setIsLoggedIn(false);
        setIsAdmin(false);
        navigate("/login");
      })
      .catch(err => console.error("Logout failed", err));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${searchQuery}`);
      setSuggestions([]);
    }
  };

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const debounce = setTimeout(() => {
      axios.get("http://localhost:3001/products/suggestions", {
        params: { query: searchQuery }
      })
        .then(res => setSuggestions(res.data))
        .catch(() => setSuggestions([]));
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleSuggestionClick = (text) => {
    setSearchQuery(text);
    setSuggestions([]);
    navigate(`/shop?search=${text}`);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src={SnapdealLogo} alt="Snapdeal" className="snapdeal-logo" />
          <Link to="/" className="snapdeal">Vijeth's-shopSwift</Link>
        </div>

        <div className="search-container">
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="search-wrapper">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search Product"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setSuggestions([]), 150)}
              />
              {suggestions.length > 0 && (
                <ul className="suggestions-dropdown">
                  {suggestions.map((item) => (
                    <li
                      key={item._id}
                      onMouseDown={() => handleSuggestionClick(item.name)}
                      className="suggestion-item"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button type="submit" className="search-icon-container">
              <FaSearch className="search-icon" /> Search
            </button>
          </form>
        </div>

        <div className="nav-links">
          <Link to="/cart" className="cart-icon">
            <FaShoppingCart className="custom-cart-icon" />
            {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
          </Link>
          <div className="user-container">
  {isLoggedIn && <span className="username">{userName}</span>}
  <div className="user-icon-wrapper" onClick={() => setShowPopup(!showPopup)} ref={popupRef}>
  <FaUser className="user-icon" />
  <div className={`user-popup ${showPopup ? "show" : ""}`}>
      <div className="popup-btn" onClick={() => navigate("/account")}>Your Account</div>
      <div className="popup-btn" onClick={() => navigate("/orders")}>My Orders</div>
      <hr className="popup-divider" />
      {isLoggedIn ? (
        <div className="popup-btn" onClick={handleLogout}>Logout</div>
      ) : (
        <>
          <div className="popup-btn" onClick={() => navigate("/login")}>Login</div>
          <div className="popup-btn" onClick={() => navigate("/signup")}>Register</div>
        </>
      )}
    </div>
  </div>
</div>



        </div>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/shop" className="nav-link">Shop</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/about" className="nav-link">About</Link>
        {isAdmin && <Link to="/productHome" className="nav-link">Products</Link>}
      </div>
    </nav>
  );
};

export default Navbar;
