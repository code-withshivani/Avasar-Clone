import React from "react";
import "./SavingAccount.css";

const cards = [
  {
    name: "Swiggy HDFC Bank Credit Card",
    desc: "Swiggy HDFC Bank Credit Card",
    img: "HDFC.webp",
    coins: 12000,
  },
  {
    name: "Bajaj Finserv ",
    desc: "insta EMI Card",
    img: "Bajaj.webp",
    coins:2080,
  },
  {
    name: "AU Small Finance Bank",
    desc: "AU NOMO FD Credit Card",
    img: "AU.webp",
    coins: 4000,
  },
  {
    name: "SBI Credit Card",
    desc: "Get SBI Simply Save Card",
    img: "SBI.webp",
    coins:13500,
  },
];

export default function Cards() {
  return (
    <div className="saving-account">
      <div className="header">
        <h1>Cards</h1>
        <a href="/" className="see-more">
          See More →
        </a>
      </div>

      <div className="bankContainer">
        {cards.map((cards, index) => (
          <div className="bankCard" key={index}>
            <div className="logo-container">
               <img src={`/${cards.img}`}alt={cards.name} className="logo" />
            </div> 
            <h2>{cards.name}</h2>
            <p>{cards.desc}</p>
            <button className="coin-btn">Earn Upto {cards.coins} coins</button>
          </div>
        ))}
      </div>
    </div>
  );
}
