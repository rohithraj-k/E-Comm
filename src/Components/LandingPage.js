import React from "react";
import Home from "./Home";
import Header from "./Header";
import ProductList from "./ProductList";
import Footer from "./Footer";

const LandingPage = () => {
  return (
    <div>
      <Header />
      <Home />
      <ProductList />
      <Footer />
    </div>
  );
};

export default LandingPage;
