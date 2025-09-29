import React from 'react'
import { FaSearch, FaUser, FaVideo, FaBell } from 'react-icons/fa'; 
import './Header.css';


const Header = () => {
  return (
    <header className='app-header'>
   <div className='logo-section'>
    <img src="/logo.webp" alt="" className='logo' />
   </div>

 
      <div className="search-section">
        <input type="text" placeholder="What are you looking for?" className="search-input" />
        {/* Replaced the emoji with the FaSearch icon */}
        <FaSearch className="search-icon" /> 
      </div>

 <div className="user-info-section">
        <div className="total-earnings">
          <span>Total Earnings</span>
          <span className="earnings-value">₹0</span>
        </div>
        <div className="user-profile">
          <div className="profile-image-container">
            <img src="make-profile.png" alt="" />
          </div>
          <div className="user-greeting">
            <span>Hello,</span>
            <span className="user-name">Shivani Si...</span>
          </div>
        </div>
        <div className="notification-icons">
          {/* Replaced the emojis with FaVideo and FaBell icons */}
          <FaVideo className="video-icon" />
         <FaBell className="bell-icon" id='notification' />
          
            
        </div>
      </div>

    </header>
  )
}

export default Header