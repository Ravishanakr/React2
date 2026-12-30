import axios from "axios";
import React from "react";

function ProductsAll() {
  const GetAllProducts = () => {
    var promiseObject = axios.get("https://fakestoreapi.com/products");

    promiseObject
      .then((data) => {
        console.log("data");
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div style={{ padding: "50px" }}>
      <h3 style={{ marginBottom: "10px" }}>All Products</h3>
      <p style={{ marginBottom: "5px" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
        quisquam voluptatibus fuga facere dicta ex distinctio laudantium quaerat
        recusandae quos alias illo, praesentium amet earum mollitia fugit sint
        voluptatem eligendi? Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Repellendus quisquam voluptatibus fuga facere dicta ex distinctio
        laudantium quaerat recusandae quos alias illo, praesentium amet earum
        mollitia fugit sint voluptatem eligendi? Lorem ipsum dolor sit amet
        consectetur adipisicing elit. Repellendus quisquam voluptatibus fuga
        facere dicta ex distinctio laudantium quaerat recusandae quos alias
        illo, praesentium amet earum mollitia fugit sint voluptatem eligendi?
      </p>
      <br />
      <button onClick={GetAllProducts}>Get All Products</button>
    </div>
  );
}

export default ProductsAll;
