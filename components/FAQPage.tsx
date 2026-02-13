import React, { useState, useRef } from 'react';
import { Icons } from '../constants';

const FAQ_CATEGORIES = ["Account", "MT5", "Web Trade", "Deposit & Withdrawals", "Partners", "Terms", "Others"];
const POPULAR_TAGS = ["Account", "Deposit", "Leverage", "Withdrawal"];

const FAQ_ITEMS = [
  { 
    id: 1, 
    question: "Can I share one account with family or acquaintances, and if not, what is the reason?", 
    answer: "No, trading accounts are personal and cannot be shared. Each individual must have their own verified account to comply with regulatory standards and ensure the security of funds." 
  },
  { 
    id: 2, 
    question: "To what extent are personalization features such as notification settings, screen themes, and display units supported within an account?", 
    answer: "You can fully customize your trading experience including switching between light and dark modes, setting price alerts for specific assets, and changing chart display settings." 
  },
  { 
    id: 3, 
    question: "Does MIM have an auto logout feature, and if so, what criteria does it follow?", 
    answer: "Yes, for security purposes, the platform automatically logs you out after 30 minutes of inactivity. You can adjust this duration in your security settings." 
  },
  { 
    id: 4, 
    question: "How long are login records stored in the system, and can customers view them directly?", 
    answer: "Login records are stored for 12 months. You can view your recent login activity, including IP addresses and device types, in the 'Security' section of your profile." 
  },
  { 
    id: 5, 
    question: "Is there a way to temporarily suspend an account for a certain period without permanently closing it?", 
    answer: "Yes, you can request a temporary suspension by contacting support. This will freeze all trading activity and deposits until you request reactivation." 
  },
];

export const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredFAQs = FAQ_ITEMS.filter(item => 
    item.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pb-24 pt-2 px-4">
      {/* Header Section */}
      <div className="flex flex-col items-center mb-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 mb-4">
          <Icons.Headset className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-1">Customer Service</h2>
        <p className="text-sm text-gray-500 font-medium">
          24/7 Dedicated Support Center
        </p>
      </div>

      {/* Search Bar - Updated with 3D Orange Glow */}
      <div className="relative mb-4 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icons.Search className="w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Describe your issue or search..." 
          className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-orange-400 rounded-2xl text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 shadow-[0_8px_30px_-6px_rgba(251,146,60,0.4)] hover:shadow-[0_10px_40px_-6px_rgba(251,146,60,0.5)] transition-all duration-300 placeholder:text-gray-400"
        />
      </div>

      {/* Popular Tags - Centered */}
      <div className="flex justify-center mb-6">
        <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="text-xs font-bold text-gray-400 whitespace-nowrap mr-1">Popular:</span>
            {POPULAR_TAGS.map(tag => (
            <button 
                key={tag}
                className="px-3 py-1 bg-gray-100 rounded-full text-[10px] font-semibold text-gray-600 hover:bg-gray-200 transition-colors whitespace-nowrap"
                onClick={() => setSearchQuery(tag)}
            >
                {tag}
            </button>
            ))}
        </div>
      </div>

      {/* Categories Tabs - Scrollable with Arrows */}
      <div className="flex items-center gap-2 mb-6">
        {/* Left Arrow */}
        <button 
          onClick={() => scroll('left')}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-200 text-gray-500 hover:text-orange-600 hover:border-orange-200 active:bg-gray-50 transition-all shrink-0 z-10"
        >
           <Icons.ChevronRight className="w-4 h-4 rotate-180" />
        </button>

        {/* Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth px-1"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 shrink-0
                  ${isActive 
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30' 
                    : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => scroll('right')}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-200 text-gray-500 hover:text-orange-600 hover:border-orange-200 active:bg-gray-50 transition-all shrink-0 z-10"
        >
           <Icons.ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* FAQ List */}
      <div className="flex flex-col gap-3 mb-8">
        {filteredFAQs.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <div 
              key={item.id}
              className={`
                bg-white rounded-2xl border transition-all duration-300 overflow-hidden group cursor-pointer
                ${isExpanded 
                   ? 'border-amber-400 bg-[#151A25] shadow-[0_10px_30px_-10px_rgba(249,115,22,0.3)] transform -translate-y-1' 
                   : 'border-orange-200 shadow-sm hover:bg-[#151A25] hover:border-amber-400 hover:shadow-[0_10px_30px_-10px_rgba(249,115,22,0.3)] hover:-translate-y-1'}
              `}
            >
              <button 
                onClick={() => toggleExpand(item.id)}
                className="w-full text-left p-4 flex items-start justify-between gap-4"
              >
                <span className={`
                  text-sm font-bold leading-relaxed transition-colors duration-300
                  ${isExpanded ? 'text-white' : 'text-gray-800'}
                  group-hover:text-white
                `}>
                  {item.question}
                </span>
                <div className={`
                  shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300
                  ${isExpanded ? 'bg-amber-500 border-amber-500' : 'bg-transparent border-orange-200 group-hover:border-amber-500 group-hover:bg-amber-500'}
                `}>
                  {isExpanded ? (
                    <Icons.Minus className="w-4 h-4 text-white" />
                  ) : (
                    <Icons.Plus className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                  )}
                </div>
              </button>
              
              <div className={`
                transition-all duration-300 ease-in-out
                ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
              `}>
                <div className="p-4 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/10 mt-2 transition-colors">
                  <div className="pt-3">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {filteredFAQs.length === 0 && (
           <div className="text-center py-10 opacity-60">
             <p className="text-sm text-gray-500">No results found.</p>
           </div>
        )}
      </div>

      {/* Pagination */}
      {filteredFAQs.length > 0 && (
        <div className="flex justify-center items-center gap-2">
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <Icons.ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          <button className="w-8 h-8 rounded-lg bg-orange-500 text-white text-sm font-bold shadow-md shadow-orange-500/20">1</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">2</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">3</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">4</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">...</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">7</button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <Icons.ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};