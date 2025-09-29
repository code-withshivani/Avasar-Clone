import React from "react";
import "./SavingAccount.css";

const demat = [
  {
    name: "XM(Trading Point Group)",
    desc: "Invest Smatly with XM",
    img: "XM.webp",
    coins:36792,
  },
  {
    name: "Upstox ",
    desc: "Start Trading with Upstox",
    img: "upstop.webp",
    coins:3508,
  },
  {
    name: "Groww",
    desc: "Invest Smartly with Groww",
    img: "Grow.webp",
    coins:1412,
  },
  {
    name: "Angel One",
    desc: "Invest Smartly with Angel One",
    img: "angle.webp",
    coins:3200,
  },
];

export default function Demat() {
  return (
    <div className="saving-account">
      <div className="header">
        <h1>Demat Account</h1>
        <a href="/" className="see-more">
          See More 
        </a>
      </div>

      <div className="bankContainer">
        {demat.map((demat, index) => (
          <div className="bankCard" key={index}>
            <div className="logo-container">
               <img src={`/${demat.img}`}alt={demat.name} className="logo" />
            </div> 
            <h2>{demat.name}</h2>
            <p>{demat.desc}</p>
            <button className="coin-btn">Earn Upto {demat.coins} coins</button>
          </div>
        ))}
      </div>
    </div>
  );
}
