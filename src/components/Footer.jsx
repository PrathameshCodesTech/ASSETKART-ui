import React from 'react';
import { useLocation } from 'react-router-dom';
import logoImage from '../assets/AssetKart-1.png';
import '../styles/Footer.css';

const Footer = () => {
  const location = useLocation();

  // Don't show footer on login, portfolio, or properties pages
  if (
    location.pathname === '/login' || 
    location.pathname === '/portfolio' || 
    location.pathname === '/properties'
  ) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo-section">
            <img src={logoImage} alt="AssetKart" className="footer-logo-image" />
            <p className="footer-tagline">
              AssetKart offers investors to buy, sell, hold and gain more than their property holdings on Digital Assets
            </p>
          </div>
        </div>
        
        <div className="footer-content">
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><a href="#">How it works</a></li>
              <li><a href="#">Why AssetKart</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of use</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Contact Us</h4>
            <p>📧 help@assetkart.com</p>
          </div>
          
          <div className="footer-column">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-address">© 205, Olympia Business House, above Croma Showroom, Mumbai, Bangalore Highway Service Road, Thane, Pune 411 001</p>
          <p className="disclaimer">
            AssetKart creates provides a platform to legal for co-ownership of property assets. Such co-ownership is different from the traditional co-ownership or any form of fractional ownership such as time-shares before investing. Fractional investment is being offered by promoters/builders through our third-party service provider(s) with which every user needs to first enter a contract to avail fractional investment in property under construction. Selling units and investment are dependent on regulatory provisions and investors must be willing to sustain the risk of capital, despite all the precautions and pre-sales and pitfalls (which are unusual but still remain) including capital loss etc. Investments in property, like every other investment, is risky and every government or regulatory jurisdiction and investors must be willing to sustain the risk of capital, despite all the precautions and pre-sales, including capital loss etc. Investors are advised to take due care of regarding future price in property, capital growth and investment.
          </p>
          <p className="copyright">Copyright © AssetKart, 2025</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;