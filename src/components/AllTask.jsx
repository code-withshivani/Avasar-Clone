import React from "react";
import "./SavingAccount.css";

const task = [
  {
    name: "Great Learning",
    desc: "DS interview Secret 2025",
    img: "G.webp",
    coins: 1600,
  },
  {
    name: "Swiggy HDFC Bank Credit Card",
    desc: "Swiggy HDFC Bank Credit Card",
    img: "HDFC.webp",
    coins:12000,
  },
  {
    name: "MPokket",
    desc: "MPokket:instant Cash,Anytime",
    img: "MI.webp",
    coins:2400,
  },
  {
    name: "Uni Paycheck",
    desc: "Uni Paycheck: Extra Salary",
    img: "Uni.webp",
    coins:2520,
  },
];

export default function AllTask() {
  return (
    <div className="saving-account">
      <div className="header">
        <h1>All Tasks</h1>
        <a href="/" className="see-more">
          See More 
        </a>
      </div>

      <div className="bankContainer">
        {task.map((task, index) => (
          <div className="bankCard" key={index}>
            <div className="logo-container">
               <img src={`/${task.img}`}alt={task.name} className="logo" />
            </div> 
            <h2>{task.name}</h2>
            <p>{task.desc}</p>
            <button className="coin-btn">Earn Upto {task.coins} coins</button>
          </div>
        ))}
      </div>
    </div>
  );
}
