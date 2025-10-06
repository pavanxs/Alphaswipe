export interface CryptoNews {
  id: string;
  title: string;
  content: string;
  token: string;
  tokenSymbol: string;
  priceChange: number;
  volume: string;
  source: string;
  timestamp: Date;
  category: 'bullish' | 'bearish' | 'neutral';
  imageUrl?: string;
  // Trading recommendation fields
  coin: string;
  network: string;
  action: 'buy' | 'sell';
  confidence: number;
  reasoning: string;
  targetPrice?: number;
  stopLoss?: number;
}


export const mockCryptoNews: CryptoNews[] = [
  {
    id: '1',
    title: 'Bitcoin ETF Approval Sparks Massive Institutional Interest',
    content: 'Major financial institutions are rushing to allocate portions of their portfolios to Bitcoin following the recent ETF approvals. Analysts predict this could drive BTC prices to new all-time highs.',
    token: 'Bitcoin',
    tokenSymbol: 'BTC',
    priceChange: 12.5,
    volume: '$45.2B',
    source: 'CryptoNews Daily',
    timestamp: new Date('2024-01-15T10:30:00'),
    category: 'bullish',
    coin: 'BTC',
    network: 'bitcoin',
    action: 'buy',
    confidence: 0.85,
    reasoning: 'Strong institutional adoption and ETF approvals driving long-term growth',
    targetPrice: 50000,
    stopLoss: 35000
  },
  {
    id: '2',
    title: 'Ethereum Merge Successfully Completed - Network More Efficient',
    content: 'The Ethereum network has successfully transitioned to proof-of-stake, reducing energy consumption by 99%. This environmental improvement is attracting ESG-focused investors.',
    token: 'Ethereum',
    tokenSymbol: 'ETH',
    priceChange: 8.3,
    volume: '$18.7B',
    source: 'Blockchain Today',
    timestamp: new Date('2024-01-14T15:45:00'),
    category: 'bullish',
    coin: 'ETH',
    network: 'ethereum',
    action: 'buy',
    confidence: 0.90,
    reasoning: 'Successful merge to PoS and growing DeFi ecosystem',
    targetPrice: 3000,
    stopLoss: 2000
  },
  {
    id: '3',
    title: 'Solana Network Experiences Extended Outage',
    content: 'Solana blockchain faced a 4-hour outage due to network congestion, raising concerns about scalability. SOL token dropped 15% in response to the technical difficulties.',
    token: 'Solana',
    tokenSymbol: 'SOL',
    priceChange: -15.2,
    volume: '$12.1B',
    source: 'DeFi Alerts',
    timestamp: new Date('2024-01-14T09:15:00'),
    category: 'bearish',
    coin: 'SOL',
    network: 'solana',
    action: 'sell',
    confidence: 0.70,
    reasoning: 'Network outages and scalability concerns',
    targetPrice: 80,
    stopLoss: 120
  },
  {
    id: '4',
    title: 'Cardano Announces Major Partnership with Fortune 500 Company',
    content: 'Cardano blockchain secures major enterprise partnership for supply chain tracking. This real-world adoption could significantly boost ADA utility and value.',
    token: 'Cardano',
    tokenSymbol: 'ADA',
    priceChange: 22.1,
    volume: '$8.9B',
    source: 'Crypto Enterprise',
    timestamp: new Date('2024-01-13T14:20:00'),
    category: 'bullish',
    coin: 'ADA',
    network: 'cardano',
    action: 'buy',
    confidence: 0.75,
    reasoning: 'Strong enterprise partnerships and real-world adoption',
    targetPrice: 0.8,
    stopLoss: 0.4
  },
  {
    id: '5',
    title: 'Avalanche Integrates New Cross-Chain Bridge Technology',
    content: 'Avalanche introduces revolutionary cross-chain bridge that reduces transaction costs by 80%. This could position AVAX as a leading Layer 1 solution for DeFi.',
    token: 'Avalanche',
    tokenSymbol: 'AVAX',
    priceChange: 18.7,
    volume: '$5.4B',
    source: 'DeFi Pulse',
    timestamp: new Date('2024-01-13T11:00:00'),
    category: 'bullish',
    coin: 'AVAX',
    network: 'avax',
    action: 'buy',
    confidence: 0.80,
    reasoning: 'Superior technology and growing subnet adoption',
    targetPrice: 45,
    stopLoss: 25
  },
  {
    id: '6',
    title: 'Polygon Faces Competition from Emerging Layer 2 Solutions',
    content: 'New Layer 2 scaling solutions are challenging Polygon\'s market position. MATIC token shows signs of struggle as competition intensifies in the scaling sector.',
    token: 'Polygon',
    tokenSymbol: 'MATIC',
    priceChange: -8.4,
    volume: '$3.2B',
    source: 'Layer 2 Watch',
    timestamp: new Date('2024-01-12T16:30:00'),
    category: 'bearish',
    coin: 'MATIC',
    network: 'polygon',
    action: 'sell',
    confidence: 0.65,
    reasoning: 'Increasing competition from other Layer 2 solutions',
    targetPrice: 0.6,
    stopLoss: 1.0
  },
  {
    id: '7',
    title: 'Chainlink Oracle Network Expands to 50+ Blockchains',
    content: 'Chainlink announces expansion to over 50 blockchain networks, solidifying its position as the leading decentralized oracle solution. LINK token surges on the news.',
    token: 'Chainlink',
    tokenSymbol: 'LINK',
    priceChange: 14.9,
    volume: '$6.8B',
    source: 'Oracle Network News',
    timestamp: new Date('2024-01-12T13:15:00'),
    category: 'bullish',
    coin: 'LINK',
    network: 'ethereum',
    action: 'buy',
    confidence: 0.85,
    reasoning: 'Expanding oracle network and enterprise adoption',
    targetPrice: 18,
    stopLoss: 10
  },
  {
    id: '8',
    title: 'USDC Maintains Stability Amid Market Volatility',
    content: 'USDC continues to maintain its peg and shows strong utility in DeFi applications. The stablecoin market remains robust despite broader crypto market fluctuations.',
    token: 'USDC',
    tokenSymbol: 'USDC',
    priceChange: 0.1,
    volume: '$12.3B',
    source: 'Stablecoin Report',
    timestamp: new Date('2024-01-11T14:20:00'),
    category: 'bullish',
    coin: 'USDC',
    network: 'ethereum',
    action: 'buy',
    confidence: 0.95,
    reasoning: 'Stable coin with strong backing and utility',
    targetPrice: 1.02,
    stopLoss: 0.98
  },
  {
    id: '9',
    title: 'Uniswap V3 Sees Record Trading Volumes',
    content: 'Uniswap\'s latest version achieves new all-time high in daily trading volume. The DEX continues to dominate the decentralized exchange landscape.',
    token: 'Uniswap',
    tokenSymbol: 'UNI',
    priceChange: 15.2,
    volume: '$8.7B',
    source: 'DeFi Analytics',
    timestamp: new Date('2024-01-11T11:45:00'),
    category: 'bullish',
    coin: 'UNI',
    network: 'ethereum',
    action: 'buy',
    confidence: 0.80,
    reasoning: 'Leading DEX with strong governance token utility',
    targetPrice: 8,
    stopLoss: 5
  },
  {
    id: '10',
    title: 'AAVE Protocol Enhances Liquidity Mining Rewards',
    content: 'AAVE announces improved yield farming opportunities with higher APYs for liquidity providers. This could drive increased TVL to the protocol.',
    token: 'AAVE',
    tokenSymbol: 'AAVE',
    priceChange: 12.8,
    volume: '$4.2B',
    source: 'DeFi Pulse',
    timestamp: new Date('2024-01-10T16:15:00'),
    category: 'bullish',
    coin: 'AAVE',
    network: 'ethereum',
    action: 'buy',
    confidence: 0.75,
    reasoning: 'Dominant position in DeFi lending market',
    targetPrice: 120,
    stopLoss: 80
  }
];

// Function to get random news items
export function getRandomNews(count: number = 5): CryptoNews[] {
  const shuffled = [...mockCryptoNews].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Function to get news by category
export function getNewsByCategory(category: 'bullish' | 'bearish' | 'neutral'): CryptoNews[] {
  return mockCryptoNews.filter(news => news.category === category);
}

// Trading recommendation functions using the integrated CryptoNews data
export function getTradingRecommendationsFromNews(limit?: number): CryptoNews[] {
  const sorted = [...mockCryptoNews].sort((a, b) =>
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return limit ? sorted.slice(0, limit) : sorted;
}

// Function to get recommendations by action
export function getRecommendationsByAction(action: 'buy' | 'sell'): CryptoNews[] {
  return mockCryptoNews.filter(news => news.action === action);
}

// Function to get recommendations by coin
export function getRecommendationsByCoin(coin: string): CryptoNews[] {
  return mockCryptoNews.filter(news => news.coin.toLowerCase() === coin.toLowerCase());
}

// Function to get buy/sell signals
export function getBuySellSignals(): { buy: CryptoNews[], sell: CryptoNews[] } {
  const buy = mockCryptoNews.filter(news => news.action === 'buy');
  const sell = mockCryptoNews.filter(news => news.action === 'sell');
  return { buy, sell };
}
