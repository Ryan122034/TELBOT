import React, { useState } from 'react';
import { Icons } from '../constants';

// Mock Data based on the reference image
const ARTICLES = [
  {
    id: 1,
    title: "Prop Firm Challenges: Is Trading with Funded Accounts Right for You?",
    readTime: "10 MIN READ",
    date: "24 Feb 2026",
    type: 'analysis', // renders bar chart icon
  },
  {
    id: 2,
    title: "Surviving a Losing Streak: Advanced Emotional Discipline",
    readTime: "11 MIN READ",
    date: "23 Feb 2026",
    type: 'psychology', // renders brain icon
  },
  {
    id: 3,
    title: "The Professional’s Edge: Building Your Own Trading Journal",
    readTime: "13 MIN READ",
    date: "20 Feb 2026",
    type: 'psychology',
  },
  {
    id: 4,
    title: "Backtesting Masterclass: How to Prove Your Strategy Works",
    readTime: "13 MIN READ",
    date: "19 Feb 2026",
    type: 'psychology',
  }
];

export const LearningHubPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = ARTICLES.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-24 pt-2 px-4">
      {/* Header Section */}
      <div className="flex flex-col items-center mb-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/20 mb-4">
          <Icons.Learning className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Learning Hub</h2>
        <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
          Empower your trading with expert analysis, webinars, and educational guides.
        </p>
      </div>

      {/* Search Bar - Updated with 3D Orange Glow */}
      <div className="relative mb-8 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icons.Search className="w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Describe your issue or search..." 
          className="w-full pl-11 pr-4 py-4 bg-white border-2 border-orange-400 rounded-2xl text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 shadow-[0_8px_30px_-6px_rgba(251,146,60,0.4)] hover:shadow-[0_10px_40px_-6px_rgba(251,146,60,0.5)] transition-all duration-300 placeholder:text-gray-400"
        />
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {filteredArticles.map((article) => (
            <div 
              key={article.id} 
              className="bg-white rounded-[20px] p-5 shadow-sm border border-orange-200 flex flex-col justify-between h-[220px] relative overflow-hidden group hover:bg-[#151A25] hover:border-amber-500 hover:shadow-[0_15px_40px_-10px_rgba(249,115,22,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              onClick={() => console.log('Navigate to article', article.id)}
            >
              {/* Top: Icon */}
              <div className="mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#1E293B] group-hover:border-[#22D3EE]/30">
                   {article.type === 'analysis' ? (
                     <Icons.BarChart className="w-5 h-5 text-orange-500 group-hover:text-[#22D3EE] transition-colors duration-300" />
                   ) : (
                     <Icons.Brain className="w-5 h-5 text-orange-500 group-hover:text-[#22D3EE] transition-colors duration-300" />
                   )}
                </div>
              </div>

              {/* Middle: Title */}
              <h3 className="font-bold text-gray-900 leading-snug text-[15px] line-clamp-3 mb-4 group-hover:text-white transition-colors duration-300">
                {article.title}
              </h3>

              {/* Bottom: Metadata & Action */}
              <div className="flex items-end justify-between mt-auto">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400 uppercase tracking-wide group-hover:text-gray-400">
                    <Icons.Clock className="w-3 h-3 group-hover:text-amber-400 transition-colors" />
                    <span>{article.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400 uppercase tracking-wide group-hover:text-gray-400">
                    <Icons.Calendar className="w-3 h-3 group-hover:text-amber-400 transition-colors" />
                    <span>{article.date}</span>
                  </div>
                </div>
                
                {/* Arrow Button */}
                <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-amber-500 transition-all duration-300 transform group-hover:translate-x-1">
                  <Icons.ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center opacity-70">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <Icons.Search className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">No results found for "{searchQuery}"</p>
        </div>
      )}

      {/* Pagination */}
      {filteredArticles.length > 0 && (
        <div className="flex justify-center items-center gap-2">
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <Icons.ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          <button className="w-8 h-8 rounded-lg bg-orange-500 text-white text-sm font-bold shadow-md shadow-orange-500/20">1</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">2</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">3</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">4</button>
          <button className="w-8 h-8 rounded-lg bg-transparent text-gray-500 text-sm font-medium hover:bg-gray-100 transition-colors">5</button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <Icons.ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};