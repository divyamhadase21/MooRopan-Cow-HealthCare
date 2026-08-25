import Header from "./Components/Header";
import Footer from "./Components/Footer";
import OurProducts from "./Components/Products";


import Home from "./Pages/Home";
import Products from "./Pages/ProductsPage";
import About from "./Pages/AboutPage";
import Contact from "./Pages/ContactPage";

import MastiSense from "./Components/MastiSense";
import SiloRopan from "./Components/SiloRopan";

import { Routes, Route } from "react-router-dom";
import "./CSS/Home.css";

function App() {
  return (
    <div className="app-wrapper">
      {/* LanguageSwitcher removed from here */}

      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/our-products" element={<OurProducts />} />

          {/* Product Detail Pages */}
          <Route path="/products/mastisense" element={<MastiSense />} />
          <Route path="/products/siloropan" element={<SiloRopan />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
