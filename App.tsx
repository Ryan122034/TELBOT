import React, { useState } from 'react';
import { Tab } from './types';
import { BottomNav } from './components/BottomNav';
import { MarketPage } from './components/MarketPage';
import { LearningHubPage } from './components/LearningHubPage';
import { FAQPage } from './components/FAQPage';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.MARKET);

  const renderContent = () => {
    switch (currentTab) {
      case Tab.MARKET:
        return <MarketPage />;
      case Tab.LEARNING_HUB:
        return <LearningHubPage />;
      case Tab.FAQ:
        return <FAQPage />;
      default:
        return <MarketPage />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans relative">
      {/* Main Scrollable Content - Header removed */}
      <main className="w-full max-w-lg mx-auto">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
};

export default App;