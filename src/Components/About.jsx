import React from "react";
import { useTranslation } from "react-i18next";


export default function About() {
  const { t } = useTranslation();

  return (
    <section
      className="about-section"
      style={{
        padding: "90px 20px",
        backgroundColor: "#fff",
        textAlign: "center",
      }}
    >
      <div className="container">

        <h2
          className="about-title"
          style={{
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          {t("aboutTitle", "About MooRopan™ India")}
        </h2>

        <div
          className="about-underline"
          style={{
            width: "80px",
            height: "4px",
            backgroundColor: "#ff6a00",
            margin: "0 auto 20px",
          }}
        ></div>

        <p
          className="about-text"
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {t(
            "aboutText",
            "MooRopan™ India is at the forefront of dairy technology innovation, committed to improving livestock health, feed preservation, and farm automation. By combining artificial intelligence, IoT, and biotechnology, we equip dairy farmers with solutions to maximize yield, reduce losses, and enhance operational efficiency."
          )}
        </p>

      </div>
    </section>
  );
}
