import React from "react";
import "./SavingAccount.css";

const banks = [
  {
    name: "IndusInd Bank",
    desc: "IndusInd Bank offers a high-interest.",
    img: "indus.webp",
    coins: 5040,
  },
  {
    name: "Kotak Mahindra Bank",
    desc: "Kotak 811 Savings Account",
    img: "kotak.webp",
    coins: 3200,
  },
  {
    name: "IDFC FIRST Bank",
    desc: "IDFC Saving Bank Account",
    img: "IDFCE.png",
    coins: 8000,
  },
  {
    name: "SBI Bank",
    desc: "SBI Bank Savings Account",
    img: "SBI.webp",
    coins: 4000,
  }
];

export default function SavingAccounts() {
  return (
    <div className="saving-account">
      <div className="header">
        <h1>Saving Accounts</h1>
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
            <button className="coin-btn">Earn Upto {bank.coins} coins</button>
          </div>
        ))}
      </div>
    </div>
  );
}
