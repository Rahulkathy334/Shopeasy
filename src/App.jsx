import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./componets/Navbar.jsx";
import Home from "./componets/Home.jsx";
import Footer from "./componets/Footer.jsx";
import ProductCards from "./componets/Cards.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Categories from "./pages/Categories.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";

// Optional pages

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductCards />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
