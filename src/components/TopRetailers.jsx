import React from "react";
import "./TopRetailers.css";

const cards = [
  { title: "Jar", img: "jar.webp" },
  { title: "Tide Business India", img: "tide.webp" },
  { title: "PayTm", img: "Paytm.webp" },
  { title: "Upstox", img: "upstop.webp" },
  { title: "Angel One", img: "angle.webp" }
];

export default function TopRetailers() {
  return (
    <div className="top-retailers-wrapper">
     
      <div className="top-retailers-header">
        <h2 className="title">Top Retailers</h2>
        <a href="#" className="see-more">See More</a>
      </div>

     
      <div className="cards-rows">
        {cards.map((card, index) => (
          <div key={index} className="card-item">
            <div className="card-img-container">
              <img src={card.img} alt={card.title} className="cards-img" />
            </div>
            <p className="card-title">{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
