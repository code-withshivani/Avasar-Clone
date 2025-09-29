import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="/" className="nav-item">
        <img
          src="home.png"
          alt="home"
          className="nav-img"
        />
        <span>Home</span>
      </a>
      <a href="/cashback" className="nav-item">
        <img
          src="sharenearn.png"
          alt="cashback"
          className="nav-img"
        />
        <span>Cashback</span>
      </a>
      <a href="/avasar-wall" className="nav-item active">
      <div style={{marginTop: "-10px"}} className="company-logo">
        <img
          src="refer-white.png"
          alt="avasar"
          className="nav-img main-img"
        /> 
      </div>
         <span>Avasar Wall</span>
      </a>
      <a href="/refer" className="nav-item">
        <img
          src="refer.png"
          alt="refer"
          className="nav-img"
        />
        <span>Refer & Earn</span>
      </a>
      <a href="/activity" className="nav-item">
        <img
          src="activity.png"
          alt="activity"
          className="nav-img"
        />
        <span>My Activity</span>
      </a>
    </nav>
  );
};

export default Navbar;
