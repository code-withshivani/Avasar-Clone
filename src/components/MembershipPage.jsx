import React from "react";
import "./Membership.css";
import { Lock } from "lucide-react"; // lock icon

const offers = [
  {
    id: 1,
    brand: "Shop Now",
    discount: "5%",
    img: "Hosteer.webp",
    logo: "HosteerLogo.jpg",
  },
  {
    id: 2,
    brand: "Shop Now",
    discount: "70%",
    img: "Leaf-image.webp",
    logo: "leafLogo.jpg",
  },
  {
    id: 3,
    brand: "Shop Now",
    discount: "10%",
    img: "Rare-Rabbit-min.jpg",
    logo: "RareLogo.jpg",
  },
  {
    id: 4,
    brand: "Shop Now",
    discount: "11%",
    img: "blackberrys.webp",
    logo: "BBLogo.jpg",
  },
  {
    id: 5,
    brand: "Shop Now",
    discount: "50%",
    img: "Palmonas.jpg",
    logo: "PalmonasLogo.jpg",
  },
  {
    id: 6,
    brand: "Shop Now",
    discount: "Telegram Bot",
    img: "voiceFlow.png",
    logo: "VoiceFlowLogo.jpg",
  },
];

export default function MembershipPage() {
  return (
    <div className="membership-page">
      {/* Subscription Heading */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            height: "2px",
            backgroundColor: "#ffa828",
          }}
        ></div>
        <span
          style={{
            margin: "0px 10px",
            color: "#fff",
            fontWeight: "700",
            whiteSpace: "nowrap",
          }}
        >
          Your Subscription
        </span>
        <div
          style={{
            flex: 1,
            height: "2px",
            backgroundColor: "#ffa828",
          }}
        ></div>
      </div>

      {/* Banner */}
      <div className="membership-banner">
        <div className="banner-info">
          <div className="avatar">
            <img src="make-profile.png" alt="make-profile" />
          </div>
          <div>
            <h4>Avasar Membership</h4>
            <p className="status">● Not Active</p>
            <p className="subtext">Join now to unlock 70+ exclusive coupons!</p>
          </div>
        </div>
        <button className="join-btn1">JOIN NOW</button>
      </div>

      {/* Offer Grid */}
      <div className="offers-grid">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-card">
            {/* Lock at top instead of discount */}
            <div className="offer-header">
              <button className="shop-btn">{offer.brand}</button>
               <img className="lock-img" src="locked.png" alt="" />
            </div>

            {/* Image */}
            <div className="offer-img">
              <img src={offer.img} alt={offer.brand} />
            </div>

            
            <div className="offer-logo">
              <img src={offer.logo} alt={`${offer.brand} logo`} />
              < span className="discount-text">Discount:{offer.discount}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Yellow Line */}
      <div
        style={{
          marginTop: "40px",
          height: "2px",
          background: "#ffa828",
          width: "100%",
        }}
      ></div>

      {/* More Benefits Button */}
      <div className="more-benefits">
        <button className="more-btn">MORE BENEFITS</button>
      </div>
    </div>
  );
}
