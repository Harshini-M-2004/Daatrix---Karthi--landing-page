import React, { useState } from 'react';
import emailjs from '@emailjs/browser'; // Import EmailJS
import './FormPage.css';

// --- ADD YOUR EMAILJS CREDENTIALS HERE ---
// Get these from your EmailJS.com account
const YOUR_SERVICE_ID = "service_l9qd4dg";
const YOUR_ADMIN_TEMPLATE_ID = "template_viqxe41"; // The 'Admin Notification' template
const YOUR_USER_TEMPLATE_ID = "template_3lvelpl";  // The 'User Confirmation' template
const YOUR_PUBLIC_KEY = "BM3RJKr70AnFeA5Ng";
// ------------------------------------------

const FormPage = () => {
  const [showForm, setShowForm] = useState(false);

  // --- State for form fields ---
  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [factorySize, setFactorySize] = useState("");
  const [factoryLocation, setFactoryLocation] = useState("");
  const [additionalInformation, setAdditionalInformation] = useState("");

  // --- State for form submission status ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleStartAssessmentClick = () => {
    setShowForm(true);
  };

  // --- Main Email Submission Logic ---
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Simple validation
    if (!fullName || !emailAddress || !phoneNumber || !companyName) {
        setFormError("Please fill in all required fields.");
        return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setFormSuccess(false);

    // This object's keys MUST match the variables in your EmailJS templates
    const templateParams = {
      from_name: fullName,
      from_email: emailAddress,
      phone_number: phoneNumber,
      company_name: companyName,
      factory_size: factorySize || "Not specified",
      factory_location: factoryLocation || "Not specified",
      additional_info: additionalInformation || "None"
    };

    try {
      // 1. Send Email to Admin
      await emailjs.send(
        YOUR_SERVICE_ID,
        YOUR_ADMIN_TEMPLATE_ID,
        templateParams,
        YOUR_PUBLIC_KEY
      );

      // 2. Send Email to User
      await emailjs.send(
        YOUR_SERVICE_ID,
        YOUR_USER_TEMPLATE_ID,
        templateParams,
        YOUR_PUBLIC_KEY
      );

      // If both emails are successful
      setFormSuccess(true);
      // Reset form
      setFullName("");
      setEmailAddress("");
      setPhoneNumber("");
      setCompanyName("");
      setFactorySize("");
      setFactoryLocation("");
      setAdditionalInformation("");

    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormError('Failed to send booking request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // This is the main container for the section
    <div className="datrix-form-section-container">
      <div className="datrix-form-header-content">
        <h1 className="datrix-form-title">Ready to Transform Your Business?</h1>
        <p className="datrix-form-subtitle">Get your complete business health assessment today</p>
        <div className="datrix-form-features">
          <span className="datrix-form-feature-item">
            <i className="datrix-form-icon-report"></i> Instant Report
          </span>
          <span className="datrix-form-feature-item">
            <i className="datrix-form-icon-consultation"></i> Expert Consultation
          </span>
          <span className="datrix-form-feature-item">
            <i className="datrix-form-icon-roadmap"></i> Action Roadmap
          </span>
        </div>

        {!showForm && (
          <button className="datrix-form-start-button" onClick={handleStartAssessmentClick}>
            Start Your Assessment for ₹15,000 &gt;
          </button>
        )}

        {showForm && (
          <div className="datrix-form-card">
            {/* This is the top part of the form card from your image */}
            <div className="datrix-form-card-header">
                <h2 className="datrix-form-card-title">Book Your Detrix™ Assessment</h2>
                <p className="datrix-form-card-subtitle">Fill in your details below and we'll get in touch to confirm your booking.</p>
            </div>

            {/* This is the white part of the form card */}
            {/* MODIFIED: Add onSubmit={handleSubmit} to the form tag */}
            <form className="datrix-assessment-form" onSubmit={handleSubmit}>
              <div className="datrix-form-row">
                <div className="datrix-form-group">
                  <label htmlFor="fullName" className="datrix-form-label">Full Name*</label>
                  {/* MODIFIED: Add value and onChange */}
                  <input 
                    type="text" id="fullName" className="datrix-form-input" placeholder="Rajan Kumar" required 
                    value={fullName} onChange={(e) => setFullName(e.target.value)} 
                  />
                </div>
                <div className="datrix-form-group">
                  <label htmlFor="emailAddress" className="datrix-form-label">Email Address*</label>
                  {/* MODIFIED: Add value and onChange */}
                  <input 
                    type="email" id="emailAddress" className="datrix-form-input" placeholder="rajesh@example.com" required 
                    value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} 
                  />
                </div>
              </div>

              <div className="datrix-form-row">
                <div className="datrix-form-group">
                  <label htmlFor="phoneNumber" className="datrix-form-label">Phone Number*</label>
                  {/* MODIFIED: Add value and onChange */}
                  <input 
                    type="tel" id="phoneNumber" className="datrix-form-input" placeholder="9876543210" required 
                    value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} 
                  />
                </div>
                <div className="datrix-form-group">
                  <label htmlFor="companyName" className="datrix-form-label">Company/Factory Name*</label>
                  {/* MODIFIED: Add value and onChange */}
                  <input 
                    type="text" id="companyName" className="datrix-form-input" placeholder="ASC Cements Pvt. Ltd." required 
                    value={companyName} onChange={(e) => setCompanyName(e.target.value)} 
                  />
                </div>
              </div>

              <div className="datrix-form-row">
                <div className="datrix-form-group">
                  <label htmlFor="factorySize" className="datrix-form-label">Factory Size</label>
                  {/* MODIFIED: Add value and onChange */}
                  <select 
                    id="factorySize" className="datrix-form-select"
                    value={factorySize} onChange={(e) => setFactorySize(e.target.value)}
                  >
                    <option value="">Select factory size</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </div>
                <div className="datrix-form-group">
                  <label htmlFor="factoryLocation" className="datrix-form-label">Factory Location</label>
                  {/* MODIFIED: Add value and onChange */}
                  <input 
                    type="text" id="factoryLocation" className="datrix-form-input" placeholder="Tiruppur, Tamil Nadu" 
                    value={factoryLocation} onChange={(e) => setFactoryLocation(e.target.value)} 
                  />
                </div>
              </div>

              <div className="datrix-form-group datrix-full-width">
                <label htmlFor="additionalInformation" className="datrix-form-label">Additional Information (Optional)</label>
                {/* MODIFIED: Add value and onChange */}
                <textarea
                  id="additionalInformation"
                  className="datrix-form-textarea"
                  placeholder="Tell us about your specific challenges or what you hope to achieve..."
                  value={additionalInformation} onChange={(e) => setAdditionalInformation(e.target.value)}
                ></textarea>
                <span className="datrix-form-textarea-resize-handle"></span>
              </div>

              <div className="datrix-assessment-package">
                <h3 className="datrix-package-title">Assessment Package</h3>
                <div className="datrix-package-price">₹15,000</div>
                <ul className="datrix-package-features-list">
                  <li><i className="datrix-package-check-icon"></i> 10 Point Business Diagnostic</li>
                  <li><i className="datrix-package-check-icon"></i> Instant Report with Traffic Light Matrix</li>
                  <li><i className="datrix-package-check-icon"></i> 30 Min Expert Consultation (Worth ₹15,000)</li>
                  <li><i className="datrix-package-check-icon"></i> Personalized Action Roadmap</li>
                </ul>
              </div>

              {/* --- Submission Status Messages --- */}
              {formSuccess && (
                <div style={{ color: 'green', textAlign: 'center', fontWeight: 'bold' }}>
                  Booking request sent successfully!
                </div>
              )}
              {formError && (
                <div style={{ color: 'red', textAlign: 'center', fontWeight: 'bold' }}>
                  {formError}
                </div>
              )}

              {/* MODIFIED: Button is now type="submit" and shows sending status */}
              <button type="submit" className="datrix-submit-booking-button" disabled={isSubmitting}>
                {isSubmitting ? "Sending Request..." : "Submit Booking Request"}
              </button>
            </form>
            <p className="datrix-form-disclaimer">
              By submitting this form, you agree to be contacted by us. Your information is 100% confidential.
            </p>
          </div>
        )}

        <p className="datrix-form-footer-info">100% Secure • Confidential • No Hidden Fees</p>
      </div>
    </div>
  );
};

export default FormPage;