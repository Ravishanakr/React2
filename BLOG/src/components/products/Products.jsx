import React from "react";
import "./Products.css";
import { Link, Outlet } from "react-router-dom";

function Product() {
  return (
    <div>
      <h3 style={{ margin: "100px 0", textAlign: "center" }}>
        Product Component
      </h3>

      <div className="products">
        <div className="rightone">
          <Link to="electronics">Electronics</Link>
          <Link to="jewelery">Jewelery</Link>
          <Link to="mens">Mens Clothing</Link>
          <Link to="womens">Womens Clothing</Link>
        </div>
        <div className="leftone">
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}

export default Product;
