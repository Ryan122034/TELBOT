import React from 'react';
import { Tab } from '../types';
import { Icons } from '../constants';

interface BottomNavProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  const tabs = [
    { id: Tab.MARKET, label: 'MARKET', icon: Icons.Market },
    { id: Tab.LEARNING_HUB, label: 'LEARNING HUB', icon: Icons.Learning },
    { id: Tab.FAQ, label: 'FAQ', icon: Icons.FAQ },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 pb-safe pt-2 px-6 z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
      <div className="flex justify-between items-center max-w-lg mx-auto h-16">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="group flex flex-col items-center justify-center w-full"
            >
              {/* Icon Container with Pill Background for Active State */}
              <div 
                className={`
                  flex items-center justify-center px-5 py-1.5 rounded-2xl transition-all duration-300 ease-out mb-1
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 -translate-y-1' 
                    : 'bg-transparent text-gray-400 group-hover:bg-gray-50'
                  }
                `}
              >
                <tab.icon 
                  className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'scale-105' : 'scale-100'}`} 
                  strokeWidth={isActive ? 2 : 1.5}
                />
              </div>

              {/* Label */}
              <span 
                className={`
                  text-[10px] font-bold tracking-wide transition-all duration-300
                  ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'}
                `}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* iPhone Home Indicator spacing */}
      <div className="h-5 w-full bg-white/95 backdrop-blur-lg"></div>
    </div>
  );
};