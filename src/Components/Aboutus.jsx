import React from "react";
import { useTranslation } from "react-i18next";
import "../CSS/Aboutus.css";

import ankita from "../assets/ankita.jpg";
import aryan from "../assets/aryan.jpg";
import supriya from "../assets/supriya.jpg";

export default function About() {
  const { t } = useTranslation();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="about-page">
      <h1 className="about-main-title">{t("aboutTitle")}</h1>

      <div className="about-container">

        {/* LEFT SIDE MENU */}
        <div className="about-sidebar">
          <button onClick={() => scrollToSection("story")}>
            {t("ourStory")}
          </button>

          <button onClick={() => scrollToSection("mission")}>
            {t("ourMission")}
          </button>

          <button onClick={() => scrollToSection("values")}>
            {t("ourValues")}
          </button>

          <button onClick={() => scrollToSection("leadership")}>
            {t("ourLeadership")}
          </button>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="about-content">

          {/* STORY */}
          <section id="story" className="about-section-block">
            <div className="about-flex">
              <div className="about-text">
                <h2>{t("ourStory")}</h2>
                <p>{t("storyText1")}</p>
                <p>{t("storyText2")}</p>
              </div>

              <div className="about-media">
                <iframe
                  src="https://www.youtube.com/embed/4QqkWmI_kX0"
                  title="MooRopan Video"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </section>

          {/* MISSION */}
          <section id="mission" className="about-section-block">
            <div className="about-flex">
              <div className="about-text">
                <h2>{t("ourMission")}</h2>
                <p>{t("missionText")}</p>
              </div>

              <div className="vision-box">
                <h3>{t("visionTitle")}</h3>
                <ul>
                  <li>{t("visionPoint1")}</li>
                  <li>{t("visionPoint2")}</li>
                  <li>{t("visionPoint3")}</li>
                </ul>
              </div>
            </div>
          </section>

          {/* VALUES (FIXED STRUCTURE) */}
          <section id="values" className="values-section">
            <div className="values-wrapper">

              <h2 className="values-title">{t("ourValues")}</h2>

              <div className="values-cards">

                <div className="value-card">
                  <div className="icon-circle">🌿</div>
                  <h3>{t("value1Title")}</h3>
                  <p>{t("value1Text")}</p>
                </div>

                <div className="value-card">
                  <div className="icon-circle">🏅</div>
                  <h3>{t("value2Title")}</h3>
                  <p>{t("value2Text")}</p>
                </div>

                <div className="value-card">
                  <div className="icon-circle">🤝</div>
                  <h3>{t("value3Title")}</h3>
                  <p>{t("value3Text")}</p>
                </div>

              </div>

            </div>
          </section>

          {/* LEADERSHIP */}
          <section id="leadership" className="leadership-section">
            <h2 className="leadership-title">{t("ourLeadership")}</h2>

            <div className="leadership-cards">

              <div className="leader-card">
                <div className="leader-image-wrapper">
                  <img src={ankita} alt={t("leader1Name")} />
                </div>
                <h3>{t("leader1Name")}</h3>
                <p>{t("leader1Role")}</p>
              </div>

              <div className="leader-card">
                <div className="leader-image-wrapper">
                  <img src={aryan} alt={t("leader2Name")} />
                </div>
                <h3>{t("leader2Name")}</h3>
                <p>{t("leader2Role")}</p>
              </div>

              <div className="leader-card">
                <div className="leader-image-wrapper">
                  <img src={supriya} alt={t("leader3Name")} />
                </div>
                <h3>{t("leader3Name")}</h3>
                <p>{t("leader3Role")}</p>
              </div>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}