import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaHome,
  FaCalendarAlt,
  FaImages,
  FaUsers,
  FaAddressBook,
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <div className="footer-logo">
            <img src="/logo.png" alt="SESS Logo" className="footer-logo-img" />
          </div>
          <p className="footer-tagline">
            Empowering the next generation of software engineers
          </p>
        </div>

        {/* Middle Section */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">
                <FaHome /> Home
              </Link>
            </li>
            <li>
              <Link to="/events">
                <FaCalendarAlt /> Events
              </Link>
            </li>
            <li>
              <Link to="/gallery">
                <FaImages /> Gallery
              </Link>
            </li>
            <li>
              <Link to="/team">
                <FaUsers /> Team
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <FaAddressBook /> Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <ul>
            <li>
              <a href="https://facebook.com" id="facebook" target="_blank" rel="noreferrer">
                <FaFacebook /> Facebook
              </a>
            </li>
            <li>
              <a href="https://instagram.com" id="instagram" target="_blank" rel="noreferrer">
                <FaInstagram /> Instagram
              </a>
            </li>
            <li>
              <a href="https://tiktok.com" id="tiktok" target="_blank" rel="noreferrer">
                <FaTiktok /> TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />
      <p className="footer-copy">
        © 2025 SESS — Software Engineering Student Society. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
