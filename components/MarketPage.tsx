import React, { useEffect, useState } from 'react';
import { CryptoCard } from './CryptoCard';
import { BannerCarousel } from './BannerCarousel';
import { MARKET_SECTIONS, US_EURO_INDICES, ASIA_INDICES } from '../constants';
import { CryptoData } from '../types';

export const MarketPage: React.FC = () => {
  const [sections, setSections] = useState(MARKET_SECTIONS);
  const [loading, setLoading] = useState(true);

  // Helper to determine active index set
  const getActiveIndices = () => {
    const hour = new Date().getUTCHours();
    // Asia time: Roughly 23:00 UTC (previous day) to 08:00 UTC
    // During this time, Nikkei, Hang Seng, KOSPI are active or recently active.
    if (hour >= 23 || hour < 8) {
      return ASIA_INDICES;
    }
    // US/Europe time: Roughly 08:00 UTC to 23:00 UTC
    // During this time, European and then US markets are active.
    return US_EURO_INDICES;
  };

  // Function to fetch data from Yahoo Finance via CORS proxy
  const fetchMarketData = async () => {
    try {
      // 1. Determine which indices to show based on current time
      const activeIndices = getActiveIndices();

      // 2. Prepare the section structure with dynamic indices
      const sectionsToFetch = MARKET_SECTIONS.map(section => {
        if (section.title === 'INDEX') {
          return { ...section, data: activeIndices };
        }
        return section;
      });

      const updatedSections = await Promise.all(
        sectionsToFetch.map(async (section) => {
          const updatedData = await Promise.all(
            section.data.map(async (asset) => {
              try {
                // Yahoo Finance API endpoint through a public CORS proxy
                // Fetching 1 day range with 30m interval to get ~48 points (enough for >24 points requirement)
                const response = await fetch(
                  `https://corsproxy.io/?` + 
                  encodeURIComponent(
                    `https://query1.finance.yahoo.com/v8/finance/chart/${asset.ticker}?range=1d&interval=30m`
                  )
                );
                
                if (!response.ok) throw new Error('Network response was not ok');
                
                const result = await response.json();
                const quote = result.chart.result[0];
                
                // Extract price
                const currentPrice = quote.meta.regularMarketPrice;
                const prevClose = quote.meta.chartPreviousClose;
                const change = ((currentPrice - prevClose) / prevClose) * 100;
                
                // Extract Chart Data (filter nulls)
                const timestamps = quote.timestamp;
                const prices = quote.indicators.quote[0].close;
                
                const chartData = timestamps.map((_: any, i: number) => ({
                  value: prices[i]
                })).filter((pt: any) => pt.value !== null && pt.value !== undefined);

                // If we got valid data, return updated asset
                if (currentPrice && chartData.length > 0) {
                  return {
                    ...asset,
                    price: currentPrice,
                    change24h: change,
                    chartData: chartData.length > 24 ? chartData : asset.chartData // Fallback if too few points
                  };
                }
                return asset; // Return original if data incomplete
              } catch (err) {
                // Silently fail and use mock data for this specific asset
                // console.warn(`Failed to fetch ${asset.ticker}`, err);
                return asset;
              }
            })
          );
          
          return { ...section, data: updatedData };
        })
      );
      
      setSections(updatedSections);
    } catch (error) {
      console.error("Global fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
    // Refresh every 60 seconds
    const interval = setInterval(fetchMarketData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pb-24 pt-2">
      {/* Top Banner Carousel */}
      <BannerCarousel />

      {/* Market Sections */}
      {sections.map((section) => (
        <div key={section.title} className="mb-8">
          {/* Enhanced Section Title */}
          <div className="flex items-center gap-3 px-4 mb-4">
             {/* Decorative Amber Accent Line */}
             <div className="w-1.5 h-6 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full shadow-md"></div>
             
             {/* Styled Title Text with Gradient and Shadow */}
             <h3 className="text-xl font-black text-slate-800 tracking-wide uppercase drop-shadow-sm flex items-center">
               <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-600">
                 {section.title}
               </span>
             </h3>
          </div>
          
          <div className="grid grid-cols-3 gap-2 px-3">
            {section.data.map((asset) => (
              <CryptoCard key={asset.id} data={asset} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};