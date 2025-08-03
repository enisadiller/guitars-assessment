import React from 'react';
import sms from '../assets/sms.png';
import location from '../assets/location.svg';
import logo from '../assets/Group 5188.png';
import insta from '../assets/insta.svg';
import facebook from '../assets/fb.svg';
import twitter from '../assets/twt.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <div className="footer-logo">
            <img src={logo} alt="logo" />
          </div>
          <div className="footer-contact">
            <span><img src={sms} alt="sms" /></span>
            <span>Enquiry@VibeStrings.com</span>
          </div>
          <div className="footer-contact">
            <span><img src={location} alt="location" /></span>
            <span>San Francisco</span>
          </div>
        </div>
        
        <div className="footer-column">
          <h3>PAGES</h3>
          <ul>
            <li><a href="#">Store</a></li>
            <li><a href="#">Collections</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>PRODUCT</h3>
          <ul>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Copyright</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>FOLLOW US</h3>
          <div className="social-icons">
          <img src={facebook} alt="facebook" />
            <img src={insta} alt="insta" />
            <img src={twitter} alt="twitter" />
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        © 2022 Copyright.VibeStrings.
      </div>
    </footer>
  );
};

export default Footer; 