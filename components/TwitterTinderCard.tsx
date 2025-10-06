'use client';

import React, { useState, useRef } from 'react';
import { motion, PanInfo, useAnimation } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Heart, MessageCircle, Repeat2, Twitter, DollarSign, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TradingModal } from './TradingModal';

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
  // Trading data fields
  coin?: string;
  network?: string;
  action?: 'buy' | 'sell';
  confidence?: number;
  reasoning?: string;
  targetPrice?: number;
  stopLoss?: number;
}

interface TwitterTinderCardProps {
  post: TwitterPost;
  onSwipe: (direction: 'left' | 'right' | 'up', post: TwitterPost) => void;
  onFollow?: (post: TwitterPost) => void;
  onAnalyze?: (post: TwitterPost) => void;
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function TwitterTinderCard({ post, onSwipe, onFollow, onAnalyze, onSwapSuccess }: TwitterTinderCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<'buy' | 'sell'>('buy');
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const getSentimentIcon = () => {
    switch (post.sentiment) {
      case 'bullish':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'bearish':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <Minus className="h-4 w-4 text-gray-400" />;
    }
  };

  const getSentimentColor = () => {
    switch (post.sentiment) {
      case 'bullish':
        return 'border-l-green-400';
      case 'bearish':
        return 'border-l-red-400';
      default:
        return 'border-l-gray-400';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const { offset, velocity } = info;
    const threshold = 100;

    if (Math.abs(offset.x) > threshold || Math.abs(velocity.x) > 500) {
      if (offset.x > 0) {
        // Swipe right - follow/positive action
        controls.start({
          x: 500,
          opacity: 0,
          rotate: 30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => {
          onSwipe('right', post);
          if (onFollow) onFollow(post);
        }, 300);
      } else {
        // Swipe left - dismiss
        controls.start({
          x: -500,
          opacity: 0,
          rotate: -30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => onSwipe('left', post), 300);
      }
    } else if (Math.abs(offset.y) > threshold && Math.abs(offset.y) > Math.abs(offset.x)) {
      // Swipe up - open trading modal
      controls.start({
        y: -500,
        opacity: 0,
        scale: 0.8,
        transition: { duration: 0.3 }
      });
      setTimeout(() => {
        if (onAnalyze) onAnalyze(post);
        setSelectedAction(post.sentiment === 'bullish' ? 'buy' : 'sell');
        setIsTradingModalOpen(true);
      }, 300);
    } else {
      // Reset position
      controls.start({
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 0.3 }
      });
    }

    setDragOffset({ x: 0, y: 0 });
  };

  const handleDrag = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDragOffset({ x: info.offset.x, y: info.offset.y });
  };

  const handleBuyClick = () => {
    setSelectedAction('buy');
    setIsTradingModalOpen(true);
  };

  const handleSellClick = () => {
    setSelectedAction('sell');
    setIsTradingModalOpen(true);
  };

  const handleTradingConfirm = (allocation: number) => {
    console.log(`Confirmed ${selectedAction} with ${allocation}% allocation for ${post.token || 'unknown token'}`);
    // Here you would typically make an API call to execute the trade
    setIsTradingModalOpen(false);
  };

  const getTradingData = () => {
    if (!post.token || !post.coin || !post.network || !post.action) {
      return undefined;
    }

    return {
      coin: post.coin,
      name: post.token,
      network: post.network,
      action: post.action,
      confidence: post.confidence || 0.7,
      reasoning: post.reasoning || `Based on ${post.sentiment} sentiment from ${post.author}`,
      targetPrice: post.targetPrice,
      stopLoss: post.stopLoss
    };
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <motion.div
        ref={cardRef}
        className={`relative w-full bg-card rounded-2xl shadow-2xl border-2 ${getSentimentColor()} cursor-grab active:cursor-grabbing select-none tinder-card mobile-touch`}
        style={{
          height: '400px',
          background: 'linear-gradient(135deg, oklch(1 0 45) 0%, oklch(0.96 0.02 45) 100%)',
        }}
        animate={isDragging ? controls : {
          rotate: [0, 1, -1, 0],
        }}
        transition={{
          rotate: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.7}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDrag={handleDrag}
        whileTap={{ scale: 1.05 }}
      >
        {/* Swipe indicators */}
        {dragOffset.x > 50 && (
          <div className="absolute inset-0 bg-green-500/20 rounded-2xl flex items-center justify-center z-10">
            <div className="bg-green-500 text-white px-4 py-2 rounded-full font-bold">
              FOLLOW TREND
            </div>
          </div>
        )}

        {dragOffset.x < -50 && (
          <div className="absolute inset-0 bg-red-500/20 rounded-2xl flex items-center justify-center z-10">
            <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
              DISMISS
            </div>
          </div>
        )}

        {dragOffset.y < -50 && (
          <div className="absolute inset-0 bg-blue-500/20 rounded-2xl flex items-center justify-center z-10">
            <div className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold">
              ANALYZE
            </div>
          </div>
        )}

        {/* Card content */}
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Twitter className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <div className="font-bold text-base">{post.author}</div>
                <div className="text-sm text-muted-foreground">{post.handle}</div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {post.timestamp.toLocaleDateString()}
            </div>
          </div>

          {/* Token badge */}
          {post.token && (
            <div className="mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-primary/10 text-primary">
                ${post.token}
              </span>
            </div>
          )}

          {/* Content */}
          <p className="text-base text-muted-foreground flex-1 mb-4 leading-relaxed">
            {post.content}
          </p>

          {/* Engagement stats */}
          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              {formatNumber(post.engagement.likes)}
            </div>
            <div className="flex items-center gap-1">
              <Repeat2 className="h-4 w-4" />
              {formatNumber(post.engagement.retweets)}
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              {formatNumber(post.engagement.replies)}
            </div>
          </div>

          {/* Sentiment indicator */}
          <div className="flex items-center gap-2 mb-4">
            {getSentimentIcon()}
            <span className="text-sm font-semibold capitalize text-muted-foreground">
              {post.sentiment} sentiment
            </span>
          </div>

          {/* Action buttons */}
          {
            <div className="flex gap-3 mt-auto">
              <Button
                variant="outline"
                size="lg"
                onClick={handleSellClick}
                className="flex-1 h-14 rounded-full border-2 border-red-400/50 text-red-400 hover:bg-red-400/10 font-bold text-xl"
              >
                <DollarSign className="h-4 w-4 mr-1" />
                SELL
              </Button>
              <Button
                size="lg"
                onClick={handleBuyClick}
                className="flex-1 h-14 rounded-full bg-green-600 hover:bg-green-700 font-bold text-xl"
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                BUY
              </Button>
            </div>
          }
        </div>
      </motion.div>

      {/* Trading Modal */}
      <TradingModal
        isOpen={isTradingModalOpen}
        onClose={() => setIsTradingModalOpen(false)}
        coinData={getTradingData() || undefined}
        onConfirm={handleTradingConfirm}
        onSwapSuccess={onSwapSuccess}
      />
    </div>
  );
}
