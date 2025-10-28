import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      {/* === Hero Section === */}
      <section className="contact-hero">
        <div className="overlay-dark">
          <h1 className="hero-title">Get in Touch</h1>
          <p className="hero-subtitle">
            Have a question or need assistance? We’re here to help you navigate your visa journey.
          </p>
        </div>
      </section>

      {/* === Contact Section === */}
      <section className="contact-section container">
        <div className="contact-wrapper">
          {/* Left Info */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>
              Reach out to our team using the details below or fill out the
              form, and we’ll get back to you shortly.
            </p>
            <ul className="info-list">
              <li>
                <i className="bi bi-geo-alt-fill"></i>
                <span>123 Migration Way, Sydney, NSW 2000, Australia</span>
              </li>
              <li>
                <i className="bi bi-telephone-fill"></i>
                <span>+61 2 5550 7890</span>
              </li>
              <li>
                <i className="bi bi-envelope-fill"></i>
                <span>info@eibeyon.com</span>
              </li>
              <li>
                <i className="bi bi-clock-fill"></i>
                <span>Mon – Fri: 9:00 AM – 5:00 PM (AEST)</span>
              </li>
            </ul>

            <div className="social-icons">
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-linkedin"></i></a>
              <a href="#"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact-form-container">
            <h2>Send Us a Message</h2>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-row">
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button type="submit" className="send-btn">
                  <i className="bi bi-send-fill me-2"></i> Send Message
                </button>
              </form>
            ) : (
              <div className="thankyou-message">
                <i className="bi bi-check-circle-fill"></i>
                <h3>Thank you!</h3>
                <p>Your message has been sent successfully. We’ll get back to you soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
