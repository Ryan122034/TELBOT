export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  ticker: string; // Yahoo Finance Ticker
  price: number;
  change24h: number;
  chartData: { value: number }[];
  color: string;
  iconUrl: string;
}

export enum Tab {
  MARKET = 'MARKET',
  LEARNING_HUB = 'LEARNING HUB',
  FAQ = 'FAQ'
}