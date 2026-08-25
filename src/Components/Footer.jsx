import React from "react";
import "../CSS/Footer.css";
import { FaInstagram, FaLinkedinIn, FaYoutube, FaLink } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* LEFT */}
        <div className="footer-col">
          <h2 className="footer-logo">🍃 MooRopan™</h2>
          <p className="footer-desc">
            {t("footerDesc")}
          </p>

          <h4>{t("callUsFooter")}</h4>
          <p>(+91) 90999 52892</p>
          <p>(+91) 96384 54748</p>

          <div className="footer-social">
            <FaInstagram />
            <FaLinkedinIn />
            <FaYoutube />
            <FaLink />
          </div>
        </div>

        {/* MIDDLE */}
        <div className="footer-col">
          <h3>{t("productsFooter")}</h3>
          <ul>
            <li>MastiSense™</li>
            <li>SiloRopan™</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h3>{t("companyFooter")}</h3>
          <ul>
            <li>{t("home")}</li>
            <li>{t("aboutUsFooter")}</li>
            <li>{t("products")}</li>
            <li>{t("contact")}</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MooRopan™, Inc. {t("allRights")}
      </div>
    </footer>
  );
}
