import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  // Array of background images
  const images = [
    '/header_img1.jpg',
    '/header_img2.jpg',  // Add your image paths here
    '/header_img3.jpg',
    '/header_img4.jpg'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className='header'
      style={{
        background: `url(${images[currentImageIndex]}) no-repeat center center`,
        backgroundSize: 'cover',
        transition: 'background-image 0.5s ease-in-out'
      }}
    >
      <div className="header-contents">
        <h2>Order your favourite dessert!</h2>
        <p>Home-baked with fresh ingredients, completely eggless, and free from preservatives.</p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;