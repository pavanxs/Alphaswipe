'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TinderCard } from './TinderCard';
import { CryptoNews, getRandomNews } from '@/lib/crypto-news-data';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

interface SwapResponse {
  id: string;
  createdAt: string;
  depositCoin: string;
  settleCoin: string;
  depositNetwork: string;
  settleNetwork: string;
  depositAddress: string;
  depositMemo?: string;
  settleAddress: string;
  settleMemo?: string;
  depositMin: string;
  depositMax: string;
  refundAddress?: string;
  refundMemo?: string;
  type: string;
  expiresAt: string;
  status: string;
  averageShiftSeconds: string;
  externalId?: string;
  settleCoinNetworkFee: string;
  networkFeeUsd: string;
}

interface TinderStackProps {
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function TinderStack({ onSwapSuccess }: TinderStackProps) {
  const [cards, setCards] = useState<CryptoNews[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize cards on component mount
  useEffect(() => {
    loadNewCards();
  }, []);

  const loadNewCards = () => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      const newCards = getRandomNews(5);
      setCards(newCards);
      setIsLoading(false);
    }, 500);
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up', news: CryptoNews) => {
    // Remove the swiped card
    setCards(prev => prev.filter(card => card.id !== news.id));
  };

  const handleBuy = (news: CryptoNews) => {
    // Remove from cards after buying
    setCards(prev => prev.filter(card => card.id !== news.id));
  };

  const handleSell = (news: CryptoNews) => {
    // Remove from cards after selling
    setCards(prev => prev.filter(card => card.id !== news.id));
  };

  return (
    <div className="min-h-screen bg-background mobile-hide-scrollbar">
      <div className="max-w-md mx-auto mobile-scroll">

        {/* Card Stack */}
        <div className="relative h-[400px] mb-6">
          <AnimatePresence>
            {cards.length > 0 ? (
              <>
                {/* Background cards (stacked) */}
                {cards.slice(1, 3).map((card, index) => (
                  <motion.div
                    key={`bg-${card.id}`}
                    className="absolute inset-0"
                    initial={{ scale: 0.95 - index * 0.02, opacity: 0.7 - index * 0.1 }}
                    animate={{ scale: 0.95 - index * 0.02, opacity: 0.7 - index * 0.1 }}
                    exit={{ scale: 0.9 - index * 0.02, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-full h-full bg-card rounded-2xl border border-border shadow-lg overflow-hidden">
                      {/* Card content - simplified for background */}
                      <div className="p-4 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${card.category === 'bullish' ? 'bg-green-400' : card.category === 'bearish' ? 'bg-red-400' : 'bg-gray-400'}`} />
                            <span className="text-xs text-muted-foreground">
                              {card.source}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {card.timestamp.toLocaleDateString()}
                          </span>
                        </div>

                        {/* Token info */}
                        <div className="mb-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg font-bold text-primary">
                              {card.tokenSymbol}
                            </span>
                            <div className={`text-sm font-medium ${
                              card.priceChange > 0 ? 'text-green-400' :
                              card.priceChange < 0 ? 'text-red-400' : 'text-gray-400'
                            }`}>
                              {card.priceChange > 0 ? '+' : ''}{card.priceChange}%
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Volume: {card.volume}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-sm font-bold mb-2 text-card-foreground line-clamp-2">
                          {card.title}
                        </h3>

                        {/* Content */}
                        <p className="text-xs text-muted-foreground flex-1 line-clamp-3">
                          {card.content}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Top card */}
                <motion.div
                  key={cards[0]?.id}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <TinderCard
                    news={cards[0]}
                    onSwipe={handleSwipe}
                    onBuy={handleBuy}
                    onSell={handleSell}
                    onSwapSuccess={onSwapSuccess}
                  />
                </motion.div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-muted-foreground mb-6 text-lg">No more news to review</div>
                  <Button onClick={loadNewCards} disabled={isLoading} size="lg" className="h-14 px-8 rounded-full touch-target font-bold text-lg">
                    {isLoading ? (
                      <>
                        <RefreshCw className="h-6 w-6 mr-3 animate-spin" />
                        Loading News...
                      </>
                    ) : (
                      'Load More News'
                    )}
                  </Button>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
