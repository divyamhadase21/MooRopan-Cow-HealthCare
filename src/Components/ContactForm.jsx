import React from "react";
import { useTranslation } from "react-i18next";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "../CSS/Contact.css";

export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">
          <h2>{t("contactTitle")}</h2>
          <p>{t("contactSubtitle")}</p>

          <div className="contact-info">

            {/* EMAIL */}
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>{t("emailUs")}</h4>
                <p>mooropan@gmail.com</p>
                <span>{t("responseTime")}</span>
              </div>
            </div>

            {/* PHONE */}
            <div className="info-item">
              <FaPhoneAlt className="info-icon" />
              <div>
                <h4>{t("callUs")}</h4>
                <p>+91 90999 52892</p>
                <p>+91 96384 54748</p>
                <span>{t("workingHours")}</span>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>{t("visitUs")}</h4>
                <p>
                  Ground Floor, 10, Vivekanand Park Row House,<br />
                  Behind Honey Park Road, Opposite Heta Complex,<br />
                  Near L.P. Savani School, Adajan,<br />
                  Surat, Gujarat – 395009
                </p>

                <a
                  href="https://www.google.com/maps?q=Adajan,Surat,Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  {t("viewMap")}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form className="contact-form">
            <input type="text" placeholder={t("namePlaceholder")} required />
            <input type="text" placeholder={t("mobilePlaceholder")} required />
            <input type="email" placeholder={t("emailPlaceholder")} required />
            <textarea
              placeholder={t("messagePlaceholder")}
              rows="4"
              required
            ></textarea>

            <button type="submit">{t("submitBtn")}</button>
          </form>
        </div>

      </div>
    </section>
  );
}
