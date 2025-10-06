'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TwitterTinderCard } from './TwitterTinderCard';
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

interface TwitterPost {
  id: string;
  author: string;
  handle: string;
  content: string;
  token?: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  engagement: {
    likes: number;
    retweets: number;
    replies: number;
  };
  timestamp: Date;
}

interface TwitterTinderStackProps {
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function TwitterTinderStack({ onSwapSuccess }: TwitterTinderStackProps) {
  const [posts, setPosts] = useState<TwitterPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadNewPosts();
  }, []);

  const loadNewPosts = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Get trading recommendations from crypto news data
      const newsData = getTradingRecommendationsFromNews(10);

      // Convert crypto news to TwitterPost format
      const convertedPosts = newsData.map((news) => ({
        id: news.id,
        author: news.source,
        handle: `@${news.source.toLowerCase().replace(/\s+/g, '_')}`,
        content: news.content,
        token: news.tokenSymbol,
        sentiment: news.category,
        engagement: {
          likes: Math.floor(Math.random() * 10000) + 1000,
          retweets: Math.floor(Math.random() * 5000) + 500,
          replies: Math.floor(Math.random() * 2000) + 100
        },
        timestamp: news.timestamp,
        // Add trading data from news
        coin: news.coin,
        network: news.network,
        action: news.action,
        confidence: news.confidence,
        reasoning: news.reasoning,
        targetPrice: news.targetPrice,
        stopLoss: news.stopLoss
      }));

      setPosts(convertedPosts);
      setIsLoading(false);
    }, 500);
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up', post: TwitterPost) => {
    setPosts(prev => prev.filter(p => p.id !== post.id));
  };

  const handleFollow = (post: TwitterPost) => {
    setPosts(prev => prev.filter(p => p.id !== post.id));
  };

  const handleAnalyze = (post: TwitterPost) => {
    setPosts(prev => prev.filter(p => p.id !== post.id));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto">

        {/* Card Stack */}
        <div className="relative h-[400px] mb-6">
          <AnimatePresence>
            {posts.length > 0 ? (
              <>
                {/* Background cards */}
                {posts.slice(1, 3).map((post, index) => (
                  <motion.div
                    key={`bg-${post.id}`}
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
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-xs text-blue-500">T</span>
                            </div>
                            <div>
                              <div className="text-sm font-bold">{post.author}</div>
                              <div className="text-xs text-muted-foreground">{post.handle}</div>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {post.timestamp.toLocaleDateString()}
                          </span>
                        </div>

                        {/* Token badge */}
                        {post.token && (
                          <div className="mb-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                              ${post.token}
                            </span>
                          </div>
                        )}

                        {/* Content */}
                        <p className="text-sm text-muted-foreground flex-1 leading-relaxed">
                          {post.content}
                        </p>

                        {/* Engagement stats */}
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <span>❤️</span>
                            {post.engagement.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <span>🔄</span>
                            {post.engagement.retweets}
                          </div>
                          <div className="flex items-center gap-1">
                            <span>💬</span>
                            {post.engagement.replies}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Top card */}
                <motion.div
                  key={posts[0]?.id}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <TwitterTinderCard
                    post={posts[0]}
                    onSwipe={handleSwipe}
                    onFollow={handleFollow}
                    onAnalyze={handleAnalyze}
                    onSwapSuccess={onSwapSuccess}
                  />
                </motion.div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-muted-foreground mb-4">No more posts to review</div>
                  <Button onClick={loadNewPosts} disabled={isLoading} size="lg" className="h-12 px-6 rounded-full font-semibold">
                    {isLoading ? (
                      <>
                        <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                        Loading Posts...
                      </>
                    ) : (
                      'Load More Posts'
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
