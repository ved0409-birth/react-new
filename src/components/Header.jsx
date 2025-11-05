import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <h1 className="logo">Product Store</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
