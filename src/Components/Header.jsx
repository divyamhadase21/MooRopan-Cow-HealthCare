import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../CSS/Header.css";
import logo from "../assets/logo.png";

export default function Header() {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <header className="navbar">
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="MooRopan Logo" />
        </div>

        {/* Right Section */}
        <div className="right-section">

          {/* Navigation Links */}
          <nav className="nav-links">
            <NavLink to="/" end>
              {t("home")}
            </NavLink>

            <NavLink to="/products">
              {t("products")}
            </NavLink>

            <NavLink to="/about">
              {t("about")}
            </NavLink>

            <NavLink to="/contact">
              {t("contact")}
            </NavLink>
          </nav>

          {/* Language Dropdown */}
          <div className="language-select">
            <select value={i18n.language} onChange={handleLanguageChange}>
              <option value="en">English</option>
              <option value="mr">मराठी</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

        </div>
      </div>
    </header>
  );
}
