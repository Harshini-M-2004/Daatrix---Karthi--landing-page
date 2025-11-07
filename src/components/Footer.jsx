import React from "react";
import "./Footer.css";
import { FaShieldAlt } from "react-icons/fa";
import logo from "../assets/logo.jpg"; // <-- replace with your actual logo path

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Left */}
        <div className="footer-left">
          <img src={logo} alt="Datrix Logo" className="footer-logo" />
          <p className="footer-tagline">
            Cut Waste. Build Systems. Boost Profits.
          </p>
        </div>

        {/* Middle */}
        <div className="footer-middle">
          <h3 className="footer-title">Datrix™</h3>
          <p className="footer-description">
            The Business Intelligence Scanner for Garment Manufacturers. <br />
            Transform your factory operations with data-driven insights <br />
            and expert guidance.
          </p>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h3 className="footer-title">Trust & Security</h3>
          <ul className="footer-list">
            <li>
              <FaShieldAlt className="footer-icon" /> 100% Confidential
            </li>
            <li>
              <FaShieldAlt className="footer-icon" /> Secure Payment
            </li>
            <li>
              <FaShieldAlt className="footer-icon" /> Data Privacy Guaranteed
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>
    </footer>
  );
};

export default Footer;
