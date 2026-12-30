import { Routes, Route } from "react-router-dom";

import "./App.css";
import Home from "./components/home/Home";
import Product from "./components/products/Products";
import Nav from "./components/nav/Nav";
import Counter from "./components/counter/Counter";
import ImageComp from "./components/imageTask/ImageComp";
import Electronics from "./components/products/categories/electronics/Electronics";
import Jewelery from "./components/products/categories/jewelery/Jewelery";
import PageNotFound from "./components/pagenotfound/PageNotFound";
import ProductsAll from "./components/allproducts/ProductsAll";

function App() {
  return (
    <div className="App">
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Product />}>
          <Route path="electronics" element={<Electronics />} />
          <Route path="jewelery" element={<Jewelery />} />
        </Route>

        <Route path="/counter" element={<Counter />} />
        <Route path="/productsAll" element={<ProductsAll />} />
        <Route path="/img" element={<ImageComp />} />

        {/* Keep this route last */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
