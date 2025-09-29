import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./SellsAndEarns.css";

const cardData = [
  { title: "Loans", img: "/loans.webp" },
  { title: "Survey", img: "/offer-1.webp" },
  { title: "Cards", img: "/cards.webp" },
  { title: "High Payout Tasks", img: "/High-paying.webp" },
  { title: "All Tasks", img: "/All-task.webp" },
  { title: "Saving Accounts", img: "/saving-Acc.webp" },
  { title: "App Installs", img: "/App-Install.webp" },
  { title: "Demat Accounts", img: "/demat-Acc.webp" },
];

// helper: split data into chunks of 4
const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const Card = ({ img, title }) => (
  <div className="card-container">
    <div className="card-img">
      <img src={img} alt={title} />
    </div>
    <p className="card-title">{title}</p>
  </div>
);

const SellsAndEarns = () => {
  const slides = chunkArray(cardData, 4); 

  return (
    <div className="p-6">
      <h1 className="main-Heading">Recommend, Sell & Earn</h1>

      <Swiper
        slidesPerView={1} 
        spaceBetween={0}
        pagination={{ clickable: true }}
        modules={[Pagination]}
      >
        {slides.map((group, index) => (
          <SwiperSlide key={index}>
            <div className="cards-row">
              {group.map((card, i) => (
                <Card key={i} img={card.img} title={card.title} />
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SellsAndEarns;
