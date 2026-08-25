import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import prod1 from "../assets/Product1.jpg";
import prod2 from "../assets/product2.jpg";
import "../CSS/Products.css";

export default function Products() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section className="products-section">
      <div className="container">

        <h2 className="products-title">
          {t("productsTitle")}
        </h2>

        <div className="products-grid">

          {/* <div className="product-card">
            <img src={prod1} alt="MastiSense" />
            <h3>MastiSense™</h3>
            <p>{t("mastisenseDesc")}</p>
            <button
              className="product-btn"
              onClick={() => navigate("/products/mastisense")}
            >
              {t("viewProduct")}
            </button>
          </div> */}

          <div className="product-card">
  <div className="product-image">
    <img src={prod1} alt="MastiSense" />
  </div>

  <div className="product-content">
    <h3>MastiSense™</h3>
    <p>{t("mastisenseDesc")}</p>

    <button
      className="product-btn"
      onClick={() => navigate("/products/mastisense")}
    >
      {t("viewProduct")}
    </button>
  </div>
</div>

<div className="product-card">
  <div className="product-image">
    <img src={prod2} alt="SiloRopan" />
  </div>

  <div className="product-content">
    <h3>SiloRopan™</h3>
    <p>{t("siloropanDesc")}</p>

    <button
      className="product-btn"
      onClick={() => navigate("/products/siloropan")}
    >
      {t("viewProduct")}
    </button>
  </div>
</div>

        </div>

      </div>
    </section>
  );
}
