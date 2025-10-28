import React, { useState } from "react";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";
import "./ConsultationForm.css";

function ConsultationForm() {
  const [dateTime, setDateTime] = useState(null);

  return (
    <section className="consultation-wrapper">
      <div className="consultation-card">
        {/* Left Panel */}
<div className="consultation-info">
  <h2>Your Migration Journey Starts Here ✈️</h2>
  <p className="lead-text">
    Expert advice tailored to your needs.  
    Book your free consultation and take the first step toward your future.
  </p>

  <ul className="consultation-highlights">
    <li>🌍 Explore visa pathways designed for your goals</li>
    <li>✅ Personalized consultation with experts</li>
    <li>👨‍💼 Guidance on eligibility & documentation</li>
    <li>💡 Tips to maximize your points & success chances</li>
  </ul>

  <p className="closing-note">
    Let Eibeyon be your trusted partner in making migration simple and achievable.
  </p>
</div>


        {/* Right Panel */}
        <div className="consultation-form p-5">
          <h3 className="form-title">Book a Free Consultation</h3>
          <p className="form-highlight">
            Fill in your details and we’ll get back to you.
          </p>

          <form className="modern-form">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="input-group-modern">
                  <label>First Name *</label>
                  <input type="text" required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-group-modern">
                  <label>Last Name *</label>
                  <input type="text" required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-group-modern">
                  <label>Email *</label>
                  <input type="email" required />
                </div>
              </div>
              <div className="col-md-6">
                <div className="input-group-modern">
                  <label>Phone *</label>
                  <input type="tel" required />
                </div>
              </div>

              {/* Modern DateTime Picker */}
              <div className="col-md-12">
                <div className="input-group-modern">
                  <label>Preferred Date & Time *</label>
                  <Datetime
                    value={dateTime}
                    onChange={setDateTime}
                    dateFormat="DD-MM-YYYY"
                    timeFormat="hh:mm A"   // ✅ AM/PM
                    inputProps={{ placeholder: "Select Date & Time", required: true }}
                  />
                </div>
              </div>

              <div className="col-md-12">
                <div className="input-group-modern">
                  <label>Service Type *</label>
                  <select className="wide-select" required>
                    <option value="">Select Service</option>
                    <option>Visa Consultation</option>
                    <option>Migration Advice</option>
                    <option>Points Calculator Help</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="col-md-12">
                <div className="input-group-modern">
                  <label>Your Message</label>
                  <textarea rows="4"></textarea>
                </div>
              </div>
            </div>

            <div className="text-center mt-5">
              <button type="submit" className="btn-submit">Submit Booking</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ConsultationForm;
