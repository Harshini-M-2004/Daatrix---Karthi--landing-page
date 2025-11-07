import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.jpg";

const NavbarPage = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="navbar-logo" />
        <div className="navbar-text">
          <h3 className="navbar-title">
            Datrix<sup>™</sup>
          </h3>
          <p className="navbar-subtitle">Business Intelligence Scanner</p>
        </div>
      </div>

      <button className="navbar-button" onClick={() => scrollToSection("form-section")}>
        Get Started →
      </button>
    </header>
  );
};

export default NavbarPage;
