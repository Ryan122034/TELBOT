import React, { useState, useEffect } from 'react';
import { BANNER_IMAGES } from '../constants';

export const BannerCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNER_IMAGES.length);
    }, 4000); // 4 seconds auto-scroll

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-6 px-4">
      <div className="relative w-full h-40 rounded-xl overflow-hidden shadow-lg bg-gray-900">
        {BANNER_IMAGES.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img 
              src={banner.src} 
              alt={banner.title} 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col justify-center p-5 text-white bg-gradient-to-r from-black/80 to-transparent">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">Promo</span>
              <h3 className="text-xl font-bold leading-tight mb-1">{banner.title}</h3>
              <p className="text-xs text-gray-200 max-w-[80%]">{banner.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Dot Navigation */}
      <div className="flex justify-center mt-3 gap-2">
        {BANNER_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeIndex ? 'bg-amber-500 w-6' : 'bg-gray-300'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};