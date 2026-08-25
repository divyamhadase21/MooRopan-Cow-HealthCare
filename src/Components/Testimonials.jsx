import React from "react";
import { useTranslation } from "react-i18next";
import "../CSS/Testimonials.css";

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="testimonials">
      <div className="testimonial-header">
        <h2 className="testimonial-title">
          {t("testimonialsTitle")}
        </h2>

        <p className="testimonial-subtitle">
          {t("testimonialsSubtitle")}
        </p>
      </div>

      <div className="testimonial-container">
        {[1, 2, 3].map((item) => (
          <div className="testimonial-card" key={item}>
            <div className="stars">★★★★★</div>

            <p>{t("testimonialText")}</p>

            <div className="video-wrapper">
              <iframe
                className="testimonial-video"
                src="https://www.youtube.com/embed/4QqkWmI_kX0"
                title="Farmer Testimonial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <button className="testimonial-btn">
              {t("watchStory")}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
