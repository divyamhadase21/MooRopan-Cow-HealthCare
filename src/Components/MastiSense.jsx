import React from "react";
import "../CSS/MastiSense.css";

export default function MastiSense() {
  return (
    <section className="mastisense-section">
      
      {/* Title */}
      <h1 className="mastisense-title">
        MastiSense<sup>™</sup> – Device for Early Diagnosis of Bovine Mastitis
      </h1>

      <div className="mastisense-container">
        
        {/* LEFT CONTENT */}
        <div className="mastisense-left">
          
          <h2>Overview</h2>
          <p>
            MastiSense is a state-of-the-art diagnostic tool designed to detect
            bovine mastitis before visible symptoms emerge. Using sensor-based
            milk analysis, it provides fast, accurate, and cost-effective
            results to farmers.
          </p>

          <h2>Key Features & Benefits</h2>
          <ul>
            <li>
              <strong>Early Disease Detection:</strong> Identifies mastitis in its initial stages.
            </li>
            <li>
              <strong>Real-Time Testing:</strong> Immediate results to prevent herd infections.
            </li>
            <li>
              <strong>Cloud-Based Monitoring:</strong> Store and analyze test data over time.
            </li>
            <li>
              <strong>Cost-Effective:</strong> Eliminates the need for expensive lab tests.
            </li>
          </ul>

        </div>

        <div className="mastisense-right">
  <iframe
    src="https://www.youtube.com/embed/4QqkWmI_kX0"
    title="MastiSense Demo"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>


      </div>
    </section>
  );
}
