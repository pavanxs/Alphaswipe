'use client';

import React, { useState, useRef } from 'react';
import { motion, PanInfo, useAnimation } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ShoppingCart, DollarSign } from 'lucide-react';
import { CryptoNews } from '@/lib/crypto-news-data';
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

interface TinderCardProps {
  news: CryptoNews;
  onSwipe: (direction: 'left' | 'right' | 'up', news: CryptoNews) => void;
  onBuy?: (news: CryptoNews) => void;
  onSell?: (news: CryptoNews) => void;
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function TinderCard({ news, onSwipe, onSwapSuccess }: TinderCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<'buy' | 'sell'>('buy');
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const getSentimentIcon = () => {
    switch (news.category) {
      case 'bullish':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'bearish':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <Minus className="h-4 w-4 text-gray-400" />;
    }
  };

  const getSentimentColor = () => {
    switch (news.category) {
      case 'bullish':
        return 'border-l-green-400';
      case 'bearish':
        return 'border-l-red-400';
      default:
        return 'border-l-gray-400';
    }
  };

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const { offset, velocity } = info;
    const threshold = 100;

    // Determine swipe direction based on offset and velocity
    if (Math.abs(offset.x) > threshold || Math.abs(velocity.x) > 500) {
      if (offset.x > 0) {
        // Swipe right - add to portfolio
        controls.start({
          x: 500,
          opacity: 0,
          rotate: 30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => onSwipe('right', news), 300);
      } else {
        // Swipe left - reject
        controls.start({
          x: -500,
          opacity: 0,
          rotate: -30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => onSwipe('left', news), 300);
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
        setSelectedAction(news.category === 'bullish' ? 'buy' : 'sell');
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
    console.log(`Confirmed ${selectedAction} with ${allocation}% allocation for ${news.tokenSymbol}`);
    // Here you would typically make an API call to execute the trade
    setIsTradingModalOpen(false);
  };

  const getTradingData = () => {
    if (!news.coin || !news.network || !news.action) {
      return undefined;
    }

    return {
      coin: news.coin,
      name: news.token,
      network: news.network,
      action: news.action,
      confidence: news.confidence || 0.7,
      reasoning: news.reasoning || 'Based on market analysis',
      targetPrice: news.targetPrice,
      stopLoss: news.stopLoss
    };
  };


  return (
    <div className="relative w-full max-w-sm mx-auto px-2">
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
          <div className="absolute inset-0 bg-green-500/20 rounded-xl flex items-center justify-center z-10">
            <div className="bg-green-500 text-white px-4 py-2 rounded-full font-bold">
              ADD TO PORTFOLIO
            </div>
          </div>
        )}

        {dragOffset.x < -50 && (
          <div className="absolute inset-0 bg-red-500/20 rounded-xl flex items-center justify-center z-10">
            <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
              REJECT
            </div>
          </div>
        )}

        {dragOffset.y < -50 && (
          <div className="absolute inset-0 bg-blue-500/20 rounded-xl flex items-center justify-center z-10">
            <div className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold">
              BUY NOW
            </div>
          </div>
        )}

        {/* Card content */}
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {getSentimentIcon()}
              <span className="text-base font-semibold text-muted-foreground">
                {news.source}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              {news.timestamp.toLocaleDateString()}
            </span>
          </div>

          {/* Token info */}
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl font-bold text-primary">
                {news.tokenSymbol}
              </span>
              <div className={`flex items-center gap-1 text-base font-bold ${
                news.priceChange > 0 ? 'text-green-400' :
                news.priceChange < 0 ? 'text-red-400' : 'text-gray-400'
              }`}>
                {news.priceChange > 0 ? '+' : ''}{news.priceChange}%
              </div>
            </div>
            <div className="text-base text-muted-foreground">
              Volume: {news.volume}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-3 text-card-foreground line-clamp-2">
            {news.title}
          </h3>

          {/* Content */}
          <p className="text-base text-muted-foreground flex-1 mb-6 line-clamp-4">
            {news.content}
          </p>

          {/* Action buttons */}
          {
            <div className="flex gap-4 mt-auto">
              <Button
                variant="outline"
                size="lg"
                onClick={handleSellClick}
                className="flex-1 h-14 rounded-full border-2 border-red-400/50 text-red-400 hover:bg-red-400/10 font-bold text-xl"
              >
                <DollarSign className="h-5 w-5 mr-2" />
                SELL
              </Button>
              <Button
                size="lg"
                onClick={handleBuyClick}
                className="flex-1 h-14 rounded-full bg-primary hover:bg-primary/90 font-bold text-xl"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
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
