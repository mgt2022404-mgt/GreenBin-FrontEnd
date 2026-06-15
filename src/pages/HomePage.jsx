import React from "react";
import "./HomePage.css";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="home-container">
      <div className="hero-section">
            <div className="home">
            <img src="/logo.png" alt="Green Bin Logo" className="logo" />
            
            <h1>Welcome to Green Bin
              <p>Your eco-friendly garbage management solution.</p>
            </h1>

        <img src="/sustainbility.jpeg" alt="Homepage" className="hero-image" />
            <Link to="/submit">
            <button className="cta-button">Get Started</button>
            </Link>
            <Link to="/view">
            <button className="cta-button1">View Page</button>
            </Link>
            <Link to="/admin">
            <button className="cta-button1">Admin</button>
            </Link>
            </div>
      </div>

      <footer className="home-footer">
        <p>© 2025 Green Bin. All rights reserved.</p>
        <p>Contact Us:0752351805| Email:garbagemanagement@gmail.com</p>
      <p>Follow us: 
        <a href="#">Facebook</a> | 
        <a href="#">Twitter</a> | 
        <a href="#">Instagram</a>
      </p>
    <p><a href="privacy.html">Privacy Policy</a> | <a href="terms.html">Terms & Conditions</a></p>
      </footer>
    </div>
  );
}
