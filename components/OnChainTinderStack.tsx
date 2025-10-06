'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OnChainTinderCard } from './OnChainTinderCard';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { getTradingRecommendationsFromNews } from '@/lib/crypto-news-data';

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

interface OnChainActivity {
  id: string;
  type: 'transfer' | 'swap' | 'mint' | 'burn';
  token: string;
  amount: string;
  usdValue: number;
  from?: string;
  to?: string;
  txHash: string;
  timestamp: Date;
  significance: 'high' | 'medium' | 'low';
}

interface OnChainTinderStackProps {
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function OnChainTinderStack({ onSwapSuccess }: OnChainTinderStackProps) {
  const [activities, setActivities] = useState<OnChainActivity[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadNewActivities();
  }, []);

  const loadNewActivities = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Get trading recommendations from crypto news data
      const newsData = getTradingRecommendationsFromNews(10);

      // Convert crypto news to OnChainActivity format
      const convertedActivities = newsData.map((news) => ({
        id: news.id,
        type: 'swap' as const, // Default to swap type
        token: news.tokenSymbol,
        amount: `${Math.floor(Math.random() * 1000)} ${news.tokenSymbol}`,
        usdValue: Math.floor(Math.random() * 100000) + 10000,
        txHash: `0x${Math.random().toString(16).substr(2, 16)}`,
        timestamp: news.timestamp,
        significance: news.category === 'bullish' ? 'high' as const :
                     news.category === 'bearish' ? 'medium' as const : 'low' as const,
        // Add trading data from news
        coin: news.coin,
        network: news.network,
        action: news.action,
        confidence: news.confidence,
        reasoning: news.reasoning,
        targetPrice: news.targetPrice,
        stopLoss: news.stopLoss
      }));

      setActivities(convertedActivities);
      setIsLoading(false);
    }, 500);
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up', activity: OnChainActivity) => {
    setActivities(prev => prev.filter(a => a.id !== activity.id));
  };

  const handleMonitor = (activity: OnChainActivity) => {
    setActivities(prev => prev.filter(a => a.id !== activity.id));
  };


  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto">

        {/* Card Stack */}
        <div className="relative h-[400px] mb-6">
          <AnimatePresence>
            {activities.length > 0 ? (
              <>
                {/* Background cards */}
                {activities.slice(1, 3).map((activity, index) => (
                  <motion.div
                    key={`bg-${activity.id}`}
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
                            <div className={`w-3 h-3 rounded-full ${
                              activity.significance === 'high' ? 'bg-red-400' :
                              activity.significance === 'medium' ? 'bg-yellow-400' :
                              'bg-gray-400'
                            }`} />
                            <div className="font-medium text-sm capitalize">{activity.type}</div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {activity.timestamp.toLocaleTimeString()}
                          </span>
                        </div>

                        {/* Token & Value */}
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-lg font-bold text-primary">
                              {activity.token}
                            </span>
                            <span className="text-sm font-bold">
                              {activity.amount}
                            </span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Value: {activity.usdValue >= 1000000 ? `$${(activity.usdValue / 1000000).toFixed(1)}M` :
                                   activity.usdValue >= 1000 ? `$${(activity.usdValue / 1000).toFixed(1)}K` :
                                   `$${activity.usdValue}`}
                          </div>
                        </div>

                        {/* Transaction details */}
                        <div className="space-y-1 mb-3 text-xs">
                          <div className="text-sm font-medium">Transaction Details</div>
                          {activity.from && (
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground">From:</span>
                              <span className="font-mono bg-muted px-1 py-0.5 rounded">
                                {activity.from.length > 10 ? `${activity.from.slice(0, 6)}...${activity.from.slice(-4)}` : activity.from}
                              </span>
                            </div>
                          )}
                          {activity.to && (
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground">To:</span>
                              <span className="font-mono bg-muted px-1 py-0.5 rounded">
                                {activity.to.length > 10 ? `${activity.to.slice(0, 6)}...${activity.to.slice(-4)}` : activity.to}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Significance */}
                        <div className="mb-3">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                            activity.significance === 'high' ? 'bg-red-100 text-red-700' :
                            activity.significance === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {activity.significance} significance
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Top card */}
                <motion.div
                  key={activities[0]?.id}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <OnChainTinderCard
                    activity={activities[0]}
                    onSwipe={handleSwipe}
                    onMonitor={handleMonitor}
                    onSwapSuccess={onSwapSuccess}
                  />
                </motion.div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-muted-foreground mb-4">No more activities to review</div>
                  <Button onClick={loadNewActivities} disabled={isLoading} size="lg" className="h-12 px-6 rounded-full font-semibold">
                    {isLoading ? (
                      <>
                        <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                        Loading Activities...
                      </>
                    ) : (
                      'Load More Activities'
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
