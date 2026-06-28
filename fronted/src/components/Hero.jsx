import React, { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
  const images = [
    '/Images/back.jpeg',
    '/Images/back2.jpg',
    '/Images/back3.jpeg'
  ];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentImageIndex(index);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % images.length
    );
  };

  return (
    <section className="main-home" style={{ backgroundImage: `url(${images[currentImageIndex]})` }}>
      <div className="main-text">
        <h5>Trending Collection</h5>
        <h1>
          New Vintage <br />
          Handmade <br />
          Collections
        </h1>
        <p>There's Nothing Like Trend</p>

        <a href="shop.html" className="main-btn">
          shop now<i className="bx bx-right-arrow-alt"></i>
        </a>
      </div>

      {/* Carousel Navigation Arrows */}
      <button className="carousel-arrow carousel-prev" onClick={goToPrevious}>
        <i className="bx bx-chevron-left"></i>
      </button>
      <button className="carousel-arrow carousel-next" onClick={goToNext}>
        <i className="bx bx-chevron-right"></i>
      </button>

      {/* Carousel Dots */}
      <div className="carousel-dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>

      <div className="down-arrow">
        <a href="#trending" className="down">
          <i className="bx bx-down-arrow-alt"></i>
        </a>
      </div>
    </section>
  );
}

export default Hero;