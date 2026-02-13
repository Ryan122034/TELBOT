import React from 'react';
import { CryptoData } from '../types';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface CryptoCardProps {
  data: CryptoData;
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ data }) => {
  const isPositive = data.change24h >= 0;
  // Chart stroke matches the trend
  const strokeColor = isPositive ? '#22C55E' : '#EF4444';

  return (
    <div className="group flex flex-col bg-white rounded-2xl p-3 shadow-sm border border-amber-400 h-[140px] justify-between transition-all duration-300 hover:bg-[#151A25] hover:border-amber-500 hover:shadow-[0_10px_30px_-10px_rgba(249,115,22,0.3)] hover:-translate-y-1 cursor-pointer">
      {/* Top: Icon and Symbol */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-transparent shrink-0">
          <img 
            src={data.iconUrl} 
            alt={data.symbol} 
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/40x40?text=' + data.symbol[0];
            }}
          />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="font-bold text-gray-800 text-sm truncate group-hover:text-white transition-colors duration-300">{data.symbol}</span>
          <span className="text-[10px] text-gray-500 truncate group-hover:text-gray-400 transition-colors duration-300 uppercase">{data.name.substring(0, 10)}</span>
        </div>
      </div>

      {/* Middle: Mini Chart */}
      <div className="flex-1 w-full h-12 my-2 opacity-100 group-hover:opacity-90 transition-opacity">
         <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.chartData}>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={strokeColor} 
                strokeWidth={2} 
                dot={false} 
                isAnimationActive={false} 
              />
            </LineChart>
         </ResponsiveContainer>
      </div>

      {/* Bottom: Price and Change */}
      <div className="flex flex-col">
         {/* Price turns Cyan on hover to match reference image */}
         <span className="text-sm font-semibold text-gray-900 group-hover:text-[#22D3EE] transition-colors duration-300">
           ${data.price < 1 ? data.price.toFixed(4) : data.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
         </span>
         {/* Change percent keeps green/red logic but slightly brighter on dark bg if needed */}
         <span className={`text-xs font-medium ${isPositive ? 'text-green-500' : 'text-red-500'} group-hover:brightness-110`}>
           {isPositive ? '↑' : '↓'} {Math.abs(data.change24h).toFixed(2)}%
         </span>
      </div>
    </div>
  );
};