import React from 'react';
import { CryptoData } from './types';

// Mock Data generator (fallback)
const generateChartData = (start: number, volatility: number) => {
  let current = start;
  // Generating 30 points for detail
  return Array.from({ length: 30 }, () => {
    const change = (Math.random() - 0.5) * volatility;
    current += change;
    return { value: current };
  });
};

export const BANNER_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=1000&auto=format&fit=crop",
    title: "Zero Fees on CFD Trading",
    subtitle: "Maximize your profits with our new premium accounts."
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1000&auto=format&fit=crop",
    title: "New Leverage Options",
    subtitle: "Trade with up to 100x leverage on major pairs."
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?q=80&w=1000&auto=format&fit=crop",
    title: "Crypto Summer Bonus",
    subtitle: "Deposit now and get 10% cashback rewards."
  }
];

export const US_EURO_INDICES: CryptoData[] = [
  {
    id: 'idx-us-1',
    symbol: 'S&P 500',
    name: 'SPX',
    ticker: '%5EGSPC',
    price: 5420.50,
    change24h: 0.85,
    chartData: generateChartData(5400, 15),
    color: '#1A5CFF',
    iconUrl: 'https://flagcdn.com/w80/us.png'
  },
  {
    id: 'idx-us-2',
    symbol: 'NASDAQ',
    name: 'NDX',
    ticker: '%5EIXIC',
    price: 18560.20,
    change24h: 1.25,
    chartData: generateChartData(18400, 80),
    color: '#CE1AFF',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Nasdaq_Logo.svg/320px-Nasdaq_Logo.svg.png'
  },
  {
    id: 'idx-eu-1',
    symbol: 'EURO 50',
    name: 'STOXX',
    ticker: '%5ESTOXX50E',
    price: 4920.10,
    change24h: 0.45,
    chartData: generateChartData(4900, 20),
    color: '#003399',
    iconUrl: 'https://flagcdn.com/w80/eu.png'
  }
];

export const ASIA_INDICES: CryptoData[] = [
  {
    id: 'idx-as-1',
    symbol: 'NIKKEI',
    name: 'N225',
    ticker: '%5EN225',
    price: 38600.00,
    change24h: -0.25,
    chartData: generateChartData(38700, 150),
    color: '#BC002D',
    iconUrl: 'https://flagcdn.com/w80/jp.png'
  },
  {
    id: 'idx-as-2',
    symbol: 'HANG SENG',
    name: 'HSI',
    ticker: '%5EHSI',
    price: 18200.50,
    change24h: 0.85,
    chartData: generateChartData(18100, 100),
    color: '#C40404',
    iconUrl: 'https://flagcdn.com/w80/hk.png'
  },
  {
    id: 'idx-as-3',
    symbol: 'KOSPI',
    name: 'KS11',
    ticker: '%5EKS11',
    price: 2750.00,
    change24h: 0.50,
    chartData: generateChartData(2740, 15),
    color: '#004EA2',
    iconUrl: 'https://flagcdn.com/w80/kr.png'
  }
];

interface MarketSection {
  title: string;
  data: CryptoData[];
}

export const MARKET_SECTIONS: MarketSection[] = [
  {
    title: 'INDEX',
    data: US_EURO_INDICES // Default, will be replaced dynamically
  },
  {
    title: 'CRYPTO',
    data: [
      {
        id: 'cry-1',
        symbol: 'BTC',
        name: 'BTCUSD',
        ticker: 'BTC-USD',
        price: 64230,
        change24h: 1.12,
        chartData: generateChartData(64000, 500),
        color: '#F7931A',
        iconUrl: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=032'
      },
      {
        id: 'cry-2',
        symbol: 'ETH',
        name: 'ETHUSD',
        ticker: 'ETH-USD',
        price: 3450,
        change24h: -0.5,
        chartData: generateChartData(3500, 40),
        color: '#627EEA',
        iconUrl: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=032'
      },
      {
        id: 'cry-3',
        symbol: 'XRP',
        name: 'XRPUSD',
        ticker: 'XRP-USD',
        price: 0.60,
        change24h: 2.15,
        chartData: generateChartData(0.58, 0.02),
        color: '#23292F',
        iconUrl: 'https://cryptologos.cc/logos/xrp-xrp-logo.svg?v=032'
      }
    ]
  },
  {
    title: 'COMMODITIES',
    data: [
      {
        id: 'com-1',
        symbol: 'GOLD',
        name: 'XAU',
        ticker: 'GC=F',
        price: 2340.50,
        change24h: 0.45,
        chartData: generateChartData(2330, 10),
        color: '#FFD700',
        iconUrl: 'https://img.icons8.com/fluency/96/gold-bars.png'
      },
      {
        id: 'com-2',
        symbol: 'SILVER',
        name: 'XAG',
        ticker: 'SI=F',
        price: 30.25,
        change24h: -1.20,
        chartData: generateChartData(31, 0.5),
        color: '#C0C0C0',
        iconUrl: 'https://img.icons8.com/fluency/96/silver-bars.png'
      },
      {
        id: 'com-3',
        symbol: 'OIL',
        name: 'WTI',
        ticker: 'CL=F',
        price: 78.40,
        change24h: 2.10,
        chartData: generateChartData(76, 1),
        color: '#000000',
        iconUrl: 'https://img.icons8.com/fluency/96/oil-barrel.png'
      }
    ]
  },
  {
    title: 'FOREX',
    data: [
      {
        id: 'fx-1',
        symbol: 'EUR/USD',
        name: 'Euro',
        ticker: 'EURUSD=X',
        price: 1.0845,
        change24h: -0.15,
        chartData: generateChartData(1.0850, 0.002),
        color: '#003399',
        iconUrl: 'https://flagcdn.com/w80/eu.png'
      },
      {
        id: 'fx-2',
        symbol: 'USD/JPY',
        name: 'Yen',
        ticker: 'JPY=X',
        price: 157.80,
        change24h: 0.35,
        chartData: generateChartData(157.2, 0.4),
        color: '#BC002D',
        iconUrl: 'https://flagcdn.com/w80/jp.png'
      },
      {
        id: 'fx-3',
        symbol: 'GBP/USD',
        name: 'Pound',
        ticker: 'GBPUSD=X',
        price: 1.2750,
        change24h: 0.10,
        chartData: generateChartData(1.2740, 0.002),
        color: '#C8102E',
        iconUrl: 'https://flagcdn.com/w80/gb.png'
      }
    ]
  }
];

export const Icons = {
  Wallet: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 0 1 9-9" />
    </svg>
  ),
  Market: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
    </svg>
  ),
  Learning: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  FAQ: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
    </svg>
  ),
  Send: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  Deposit: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Withdraw: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
  ),
  Exchange: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
    </svg>
  ),
  Dots: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
    </svg>
  ),
  Close: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
  Search: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  ),
  Clock: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
  Calendar: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  ),
  ChevronRight: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
  ),
  BarChart: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  ),
  Brain: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75m-.813-6.11L7 17.25m.761-5.937a3.125 3.125 0 0 0-2.875-1.7c-.498 0-.966.108-1.394.304M9.615 12.653A3.125 3.125 0 0 1 9 10.5c0-.868.32-1.666.848-2.278m1.24 3.433a3.126 3.126 0 1 1-2.29-2.29m2.29 2.29 2.41 6.63m4.18-8.92a3.12 3.12 0 0 1 2.29 2.29m-2.29-2.29a3.12 3.12 0 0 1-2.29-2.29m2.29 2.29 2.875 1.7c.498 0 .966.108 1.394.304m-3.564-2.27a3.125 3.125 0 0 0-.848-2.278" />
    </svg>
  ),
  Headset: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h9a4.5 4.5 0 1 1 0 9h-.75c-.704 0-1.402.03-2.09.09m0 0c-.67.06-1.342.14-2.014.24m0 0a18.852 18.852 0 0 0-6.188-.87m6.188.87a18.855 18.855 0 0 1 6.187-.87m-6.187.87a18.855 18.855 0 0 0 6.187.87m-6.187-.87c-.672.1-1.344.22-2.014.36m2.014-.36c.672.1 1.344.22 2.014.36m-2.014.36c-.671.14-1.34.31-2.006.51m2.006-.51c.67.14 1.339.31 2.006.51m0 0a18.85 18.85 0 0 0-4.012 1.63m4.012-1.63c.745.28 1.474.62 2.182 1.02m-6.194-.65a18.848 18.848 0 0 1-4.012-1.63m4.012 1.63c-.745.28-1.474.62-2.182 1.02m2.182-1.02c.745-.28 1.474-.62 2.182-1.02" />
    </svg>
  ),
  Plus: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Minus: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
    </svg>
  )
};