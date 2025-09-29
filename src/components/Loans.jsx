import React from "react";
import "./SavingAccount.css";

const banks = [
  {
    name: "MPokket",
    desc: "MPoket:Instant Cash ,Anytime,Anywhere",
    img: "MI.webp",
    coins: 2400,
  },
  {
    name: "Uni Paychek",
    desc: "Uni Paychek:Extra Salary",
    img: "Uni.webp",
    coins: 2520,
  },
  {
    name: "Kiwi Card",
    desc: "Kiwi UPI Credit Card",
    img: "Kiwi.webp",
    coins:5000,
  },
    { name: "Ram Fincorp(R.K. Bansal Finance Pvt. Ltd.digital lending platform)",
    desc: "Ram Fincorp:cash Now",
    img: "Rupee.webp",
    coins:180,
  },
];

export default function  Loans() {
  return (
    <div className="saving-account">
      <div className="header">
        <h1>Loans</h1>
        <a href="#" className="see-more">
          See More 
        </a>
      </div>

      <div className="bankContainer">
        {banks.map((bank, index) => (
          <div className="bankCard" key={index}>
            <div className="logo-container">
               <img src={`/${bank.img}`}alt={bank.name} className="logo" />
            </div> 
            <h2>{bank.name}</h2>
            <p>{bank.desc}</p>
            <button className="coin-btn">Earn upto {bank.coins} coins</button>
          </div>
        ))}
      </div>
    </div>
  );
}
