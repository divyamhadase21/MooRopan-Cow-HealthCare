import React from "react";
import "../CSS/SiloRopan.css";

export default function SiloRopan() {
  return (
    <section className="siloropan-section">

      {/* Title */}
      <h1 className="siloropan-title">
        SiloRopan<sup>™</sup> – Biological Additive For Making Silage
      </h1>

      <div className="siloropan-container">
        {/* LEFT CONTENT */}
        <div className="siloropan-left">
          <h2>Overview</h2>
          <p>
            SiloRopan™ is a precision-formulated biological additive that
            enhances silage fermentation, ensuring superior nutritional
            retention and feed quality for dairy cattle.
          </p>

          <h2>Key Features & Benefits</h2>
          <ul>
            <li>
              <strong>Accelerated Fermentation:</strong> Faster pH reduction,
              silage ready in 20–25 days.
            </li>
            <li>
              <strong>Superior Quality Silage:</strong> Nil fungus growth after
              opening and nil aflatoxin.
            </li>
            <li>
              <strong>Prevents Spoilage:</strong> Reduces mold growth and feed losses.
            </li>
            <li>
              <strong>Custom Formulation:</strong> Optimized for crops like corn,
              alfalfa, and 
            </li>
          </ul>

            </div>
    

        {/* RIGHT VIDEO */}
        <div className="siloropan-right">
          <iframe
            src="https://www.youtube.com/embed/4QqkWmI_kX0"
            title="SiloRopan Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

    </section>
  );
}
