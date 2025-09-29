import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Slider.css";

const slides = [
  { id:1, img:"B-1.png" },
  { id:2, img:"B-2.png" },
  { id:3, img:"B-3.png" },
  { id:4, img:"B-4.png" },
  { id:5, img:"B-5.png" },
  { id:6, img:"B-6.png" },
  { id:7, img:"B-7.png" },
];

export default function Slider() { 
  const [index, setIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(3);

  // 🔹 handle responsiveness
  useEffect(() => {
    const handleResize = () => {
      if(window.innerWidth <= 576) setVisibleSlides(1);
      else if(window.innerWidth <= 992) setVisibleSlides(2);
      else setVisibleSlides(3);
    };
    handleResize(); // run once on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔹 auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => {
        if (prev >= slides.length - visibleSlides) {
          return 0; // go back to start, avoid blank
        }
        return prev + 1;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [visibleSlides]);

  // 🔹 buttons
  const nextSlide = () => {
    setIndex(prev => (prev >= slides.length - visibleSlides ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex(prev => (prev <= 0 ? slides.length - visibleSlides : prev - 1));
  };

  return (
    <div className="slider-container">
      <div
        className="slider-track"
        style={{
          transform: `translateX(-${index * (100 / visibleSlides)}%)`,
          transition: "transform 1s ease-in-out"
        }}
      >
        {slides.map((s) => (
          <div key={s.id} className="slide">
            <img src={s.img} alt={`slide-${s.id}`} />
          </div>
        ))}
      </div>

      <button className="arrow left" onClick={prevSlide}>
        <ChevronLeft size={20} />
      </button>
      <button className="arrow right" onClick={nextSlide}>
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
