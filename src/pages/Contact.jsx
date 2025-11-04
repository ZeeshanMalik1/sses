import React, { useState } from 'react';
import { contact } from '../data/siteData';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaTwitter } from 'react-icons/fa';
import '../styles/Contact.css';
import { FaXTwitter } from 'react-icons/fa6';


const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <main className="contact-page page-container">
      <section className="contact-section">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div className="info-content">
                  <h3>Email Us</h3>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>
              <div className="info-item">
                <FaPhone className="info-icon" />
                <div className="info-content">
                  <h3>Call Us</h3>
                  <p>{contact.phone}</p>
                </div>
              </div>
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div className="info-content">
                  <h3>Visit Us</h3>
                  <p>{contact.address}</p>
                </div>
              </div>
              <div className="social-links">
                <a href={contact.socials.instagram} target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
                <a href={contact.socials.twitter} target="_blank" rel="noreferrer">
                  <FaXTwitter/>
                </a>
              </div>
            </div>
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.8370270112814!2d72.67775891195805!3d32.07365641948859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392177bfd683f3d5%3A0xa8090086de867b9d!2sUniversity%20of%20Sargodha!5e0!3m2!1sen!2sus!4v1761556944638!5m2!1sen!2sus" 
                width="100%" 
                height="300" 
                style={{ border: 0, borderRadius: '16px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="University of Sargodha Location"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                name="name" 
                value={form.name} 
                onChange={onChange} 
                required
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                name="email" 
                value={form.email} 
                onChange={onChange} 
                required
                placeholder="Your Email"
              />
            </div>
            <div className="form-group">
              <textarea 
                name="message" 
                value={form.message} 
                onChange={onChange} 
                rows={6} 
                required
                placeholder="Your Message"
              />
            </div>
            <button type="submit" className="submit-btn">
              {isSubmitted ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
