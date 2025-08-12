import React from 'react';
import './Footer.css';
import instagram from './instagram.svg';
import facebook from './facebook.svg';
import linkedin from './linkedin.svg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          
          {/* Company Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Company</h3>
            <ul>
              <li><a href="/About" className="footer-link">About</a></li>
              <li><a href="/Product" className="footer-link">Product</a></li>
            </ul>
          </div>

          {/* Help Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Help</h3>
            <ul>
              <li><a href="/Contact" className="footer-link">Contact</a></li>
              <li><a href="/Contact" className="footer-link">Support</a></li>
              <li><a href="/Contact" className="footer-link">FAQ</a></li>
            </ul>
          </div>

          {/* Legal Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Legal</h3>
            <ul>
              <li><a href="/About" className="footer-link">Policy</a></li>
              <li><a href="/About" className="footer-link">Conditions</a></li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div className="footer-column">
            <h3 className="footer-heading">Follow Us</h3>
            <div className="social-icons">
              <a href="/https://www.instagram.com/" className="social-icon"><img src={instagram} alt="Instagram" /></a>
              <a href="/https://www.facebook.com/" className="social-icon"><img src={facebook} alt="Facebook" /></a>
              <a href="/https://www.linkedin.com/" className="social-icon"><img src={linkedin} alt="LinkedIn" /></a>
            </div>
            <p className="footer-credits">
              © 2003 Taro Taza™ | Built by <a href="https://wstack.in" className="footer-link">Wstack</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
