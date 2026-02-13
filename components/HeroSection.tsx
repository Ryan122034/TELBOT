import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-6">
      {/* Wallet Switcher */}
      <div className="bg-gray-100 rounded-full p-1 flex items-center mb-6">
        <button className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm">
          Crypto
        </button>
        <button className="text-gray-500 text-sm font-medium px-4 py-1.5 rounded-full">
          TON
        </button>
      </div>

      {/* Circular Progress Area */}
      <div className="relative w-64 h-48 flex items-center justify-center">
        {/* SVG Arc for Progress */}
        <svg className="w-64 h-64 absolute -top-8" viewBox="0 0 100 100">
          {/* Background Track */}
          <path 
            d="M 15 80 A 45 45 0 1 1 85 80" 
            fill="none" 
            stroke="#F3F4F6" 
            strokeWidth="8" 
            strokeLinecap="round" 
          />
          {/* Progress Fill (approx 30% filled visually) */}
          <path 
            d="M 15 80 A 45 45 0 0 1 25 45" 
            fill="none" 
            stroke="#3B82F6" 
            strokeWidth="8" 
            strokeLinecap="round" 
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center mt-4">
          <span className="text-blue-500 font-semibold text-sm mb-1">3 steps remaining</span>
          <h2 className="text-xl font-bold text-gray-900 leading-tight mb-3">
            Finish set up to<br />earn crypto
          </h2>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-full text-sm transition-colors">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};