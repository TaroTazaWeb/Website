import React, { useState } from 'react'; 
import emailjs from 'emailjs-com';
import './ContactBody.css';

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    message: '',
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.consent) {
      alert('You must agree to the data policy before submitting.');
      return;
    }

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      from_number: formData.number, // ✅ sending number to email
      message: formData.message,
    };

    emailjs
      .send('service_vocz68t', 'template_ihfw19s', templateParams, 'LwNJmJCah7hm4Z_pg')
      .then(
        (response) => {
          alert('Message sent successfully!');
          setFormData({ name: '', email: '', number: '', message: '', consent: false });
        },
        (error) => {
          alert('Failed to send the message, please try again.');
          console.error(error);
        }
      );
  };

  return (
    <div className="contact-container">
      {/* Contact Info Section */}
      <div className="contact-info">
        <div className="contact-card">
          <div className="icon">📧</div>
          <h3>Email Address</h3>
          <p>jagdishagri@rediffmail.com</p>
        </div>
        <div className="contact-card">
          <div className="icon">📞</div>
          <h3>Phone Number</h3>
          <p>+91 9425082220</p>
        </div>
        <div className="contact-card">
          <div className="icon">📍</div>
          <h3>Our Address</h3>
          <p>Plot no. -115, sector no. -1, Industrial Area Prithampur, 454775 Dist. Dhar (M.P.)</p>
          <p>India</p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="contact-form">
        <h2>Contact Us</h2>
        <p className="subtitle">How Can We Help You?</p>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* ✅ Added Number Field */}
          <div className="form-group">
            <label htmlFor="number">Your Phone Number *</label>
            <input
              type="tel"
              id="number"
              name="number"
              value={formData.number}
              onChange={handleChange}
              required
              pattern="[0-9]{10}" 
              title="Enter a valid 10-digit number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group checkbox">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
            />
            <label htmlFor="consent">
              I agree that my submitted data is being collected and stored.
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ContactBody() {
  return <ContactUs />;
}
