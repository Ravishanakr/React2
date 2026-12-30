import React from "react";
import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <div class="container">
      <div class="left">React Routing</div>
      <div class="right">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/counter">Counter</Link>
        <Link to="/productsAll">All Products</Link>
        <Link to="/img">ImgComponent</Link>
      </div>
    </div>
  );
}

export default Nav;
