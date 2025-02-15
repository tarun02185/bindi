import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Gallery.css';
import { assets } from '../../assets/assets';

const Gallery = () => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScrollPosition = () => {
    const container = scrollRef.current;
    if (container) {
      const isAtStart = container.scrollLeft === 0;
      const isAtEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 1;
      
      setShowLeftArrow(!isAtStart);
      setShowRightArrow(!isAtEnd);
    }
  };

  useEffect(() => {
    checkScrollPosition();
  }, []);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = 600; // Adjusted for larger images
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      
      setTimeout(checkScrollPosition, 300);
    }
  };

  return (
    <div className='gallery' id='gallery'>
      <p>Indulge in Our Delightful Bakery Creations!</p>
      <div className="gallery-container">
        {showLeftArrow && (
          <button 
            className="gallery-arrow left"
            onClick={() => scroll('left')}
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <div 
          className="gallery-images"
          ref={scrollRef}
          onScroll={checkScrollPosition}
        >
          <img src={assets.i1} alt="" />
          <img src={assets.i2} alt="" />  
          <img src={assets.i3} alt="" />  
          <img src={assets.i4} alt="" />  
          <img src={assets.i5} alt="" />  
          <img src={assets.i6} alt="" />  
          <img src={assets.i7} alt="" />  
          <img src={assets.i8} alt="" />  
          <img src={assets.i9} alt="" />  
          <img src={assets.i10} alt="" />  
          <img src={assets.i11} alt="" />  
          <img src={assets.i12} alt="" />
          <img src={assets.i13} alt="" />  
          <img src={assets.i14} alt="" /> 
          <img src={assets.i15} alt="" />
          <img src={assets.i16} alt="" />
          <img src={assets.i17} alt="" />
          <img src={assets.i18} alt="" />
          <img src={assets.i19} alt="" />
        </div>
        {showRightArrow && (
          <button 
            className="gallery-arrow right"
            onClick={() => scroll('right')}
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Gallery;