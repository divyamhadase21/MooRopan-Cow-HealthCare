import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../CSS/Hero.css";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

const images = [hero1, hero2, hero3];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">

      {/* Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="hero"
          className={`hero-image ${index === currentIndex ? "active" : ""}`}
        />
      ))}

      {/* Overlay Content */}
      <div className="hero-overlay">
        <h1>
          {t("heroTitle")}
        </h1>

        <p>
          {t("heroSubtitle")}
        </p>

        <div className="hero-buttons">
  <Link to="/products">
    <button className="explore-btn">{t("exploreBtn")}</button>
  </Link>
  <Link to="/contact">
    <button className="contact-btn">{t("contactBtn")}</button>
  </Link>
</div>

      </div>

      {/* Dots */}
      <div className="dots-container">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active-dot" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>

    </section>
  );
}
