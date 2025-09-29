import React from "react";
import { useState } from "react";
import "./Footer.css";

const Footer = () => {

   const [isVisible, setIsVisible] = useState(true);

  const logos = [
     "f-1.png",
     "f-2.png",
     "f-3.png",
     "f-4.png",
     "f-5.png",
      "f-6.png",
  ]; 
  return (
<>
    <div className="footer-banner">
        <div className="banner-left">
          <img src="premium.png" alt="badge" className="banner-icon" />
          <span>Get Exclusive Coupons, Prime Tasks from 80+ Brands!</span>
        </div>
        <button className="join-btn">JOIN NOW</button>
      </div>

    <div className="footer-container">
      <button
        className="toggle-btn"
        onClick={() => setIsVisible((prev) => !prev)}
      >
        {isVisible ? " ▲" : " ▼"}
      </button>
  {isVisible && (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h3>About Avasar</h3>
          <p>› About Us</p>
          <p>› Contact Us</p>
        </div>
        <div>
          <h3>Useful Links</h3>
          <p>› Terms and Conditions</p>
          <p>› Privacy Policy</p>
        </div>
        <div>
          <h3>Special Pages</h3>
          <p>› Refer and Earn</p>
          <p>› My Activity</p>
          <p>› Share and Earn</p>
        </div>
        <div>
          <h3>Follow us on social Media</h3>
          <div className="social-icons">
            <img src="facebook.webp" alt="fb" />
            <img src="instagram.webp" alt="ig" />
            <img src="linkedin.webp" alt="in" />
          </div>
        </div>
      </div>

      <h4 className="partner-title">Partnered with Leading innovators for Growth</h4>

      <div className="logo-slider">
        <div className="logo-track">
          {logos.concat(logos).map((logo, index) => (
            <div key={index} className="logo-item">
              <img src={logo} alt="partner" />
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2025 Avasar works Pvt. Ltd. | All Rights Reserved.</p>
        <img
          className="playstore"
          src="play_store.webp"
          alt="Google Play"
        />
      </div>
    </footer>
  )}
    </div>
    </>
  );
};
export default Footer;
