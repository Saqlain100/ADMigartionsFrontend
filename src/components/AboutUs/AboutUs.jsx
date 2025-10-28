import React from "react";
import "./AboutUs.css";

function About() {
  return (
    <div className="about-page">
      {/* === Hero Section === */}
      <section className="about-hero">
        <div className="overlay-dark">
          <h1 className="hero-title">About Eibeyon</h1>
          <p className="hero-subtitle">
            Empowering your global dreams through expert visa, education, and migration services.
          </p>
        </div>
      </section>

      {/* === Company Overview === */}
      <section className="about-intro container">
        <div className="intro-content">
          <div className="text-block">
            <h2>Who We Are</h2>
            <p>
              At <strong>Eibeyon</strong>, we are a team of dedicated migration experts, education consultants,
              and career strategists committed to helping individuals and families achieve their Australian dreams.
              From skilled migration and student visas to employer sponsorship and citizenship pathways —
              we deliver personalized solutions built on trust, transparency, and excellence.
            </p>
            <p>
              Our mission is to simplify complex migration processes and empower our clients with knowledge
              and confidence. We combine technology-driven insights with human expertise to ensure you make
              informed decisions every step of the way.
            </p>
          </div>

          <div className="image-block">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1000&q=80"
              alt="Our Team"
            />
          </div>
        </div>
      </section>

      {/* === Mission / Vision Section === */}
      <section className="mission-section">
        <div className="mission-wrapper container">
          <div className="mission-card">
            <i className="bi bi-bullseye"></i>
            <h3>Our Mission</h3>
            <p>
              To provide ethical, transparent, and tailored migration services that guide individuals and
              organizations toward successful settlement and growth in Australia.
            </p>
          </div>
          <div className="mission-card">
            <i className="bi bi-eye-fill"></i>
            <h3>Our Vision</h3>
            <p>
              To become a globally trusted brand for migration and education consultancy, helping thousands
              turn their aspirations into achievements.
            </p>
          </div>
          <div className="mission-card">
            <i className="bi bi-people-fill"></i>
            <h3>Our Values</h3>
            <p>
              Integrity, innovation, and inclusion guide everything we do. We believe in building relationships
              that last beyond visa grants.
            </p>
          </div>
        </div>
      </section>

      {/* === Team Section === */}
      <section className="team-section container">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-subtitle">
          Passionate professionals dedicated to your success.
        </p>

        <div className="team-grid">
          <div className="team-member">
            <img
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="Team Member"
            />
            <h4>Sarah Khan</h4>
            <p>Registered Migration Agent</p>
          </div>

          <div className="team-member">
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="Team Member"
            />
            <h4>James Lee</h4>
            <p>Senior Visa Consultant</p>
          </div>

          <div className="team-member">
            <img
              src="https://randomuser.me/api/portraits/women/71.jpg"
              alt="Team Member"
            />
            <h4>Amelia Wong</h4>
            <p>Education Advisor</p>
          </div>

          <div className="team-member">
            <img
              src="https://randomuser.me/api/portraits/men/80.jpg"
              alt="Team Member"
            />
            <h4>Michael Brown</h4>
            <p>Client Experience Manager</p>
          </div>
        </div>
      </section>

      {/* === CTA Section === */}
      <section className="cta-section">
        <div className="cta-content container">
          <h2>Ready to Begin Your Journey?</h2>
          <p>
            Book a consultation today and let’s take the first step toward your future in Australia.
          </p>
          <a href="/consultation" className="cta-btn">
            Book a Consultation
          </a>
        </div>
      </section>
    </div>
  );
}

export default About;
