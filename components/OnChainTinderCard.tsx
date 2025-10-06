'use client';

import React, { useState, useRef } from 'react';
import { motion, PanInfo, useAnimation } from 'framer-motion';
import { Activity, ArrowUpRight, ArrowDownRight, Zap, DollarSign, ShoppingCart } from 'lucide-react';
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
  // Trading data fields
  coin?: string;
  network?: string;
  action?: 'buy' | 'sell';
  confidence?: number;
  reasoning?: string;
  targetPrice?: number;
  stopLoss?: number;
}

interface OnChainTinderCardProps {
  activity: OnChainActivity;
  onSwipe: (direction: 'left' | 'right' | 'up', activity: OnChainActivity) => void;
  onMonitor?: (activity: OnChainActivity) => void;
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function OnChainTinderCard({ activity, onSwipe, onMonitor, onSwapSuccess }: OnChainTinderCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isTradingModalOpen, setIsTradingModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<'buy' | 'sell'>('buy');
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const getActivityIcon = () => {
    switch (activity.type) {
      case 'swap':
        return <ArrowUpRight className="h-4 w-4 text-blue-500" />;
      case 'transfer':
        return <ArrowUpRight className="h-4 w-4 text-green-500" />;
      case 'mint':
        return <Zap className="h-4 w-4 text-purple-500" />;
      case 'burn':
        return <ArrowDownRight className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSignificanceColor = () => {
    switch (activity.significance) {
      case 'high':
        return 'border-l-red-400';
      case 'medium':
        return 'border-l-yellow-400';
      case 'low':
        return 'border-l-gray-400';
      default:
        return 'border-l-gray-400';
    }
  };

  const formatValue = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return `$${value}`;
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
        // Swipe right - monitor
        controls.start({
          x: 500,
          opacity: 0,
          rotate: 30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => {
          onSwipe('right', activity);
          if (onMonitor) onMonitor(activity);
        }, 300);
      } else {
        // Swipe left - dismiss
        controls.start({
          x: -500,
          opacity: 0,
          rotate: -30,
          transition: { duration: 0.3 }
        });
        setTimeout(() => onSwipe('left', activity), 300);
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
        setSelectedAction('buy'); // Default to buy for swipe up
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
    console.log(`Confirmed ${selectedAction} with ${allocation}% allocation for ${activity.token}`);
    // Here you would typically make an API call to execute the trade
    setIsTradingModalOpen(false);
  };

  const getTradingData = () => {
    if (!activity.coin || !activity.network || !activity.action) {
      return undefined;
    }

    return {
      coin: activity.coin,
      name: activity.token,
      network: activity.network,
      action: activity.action,
      confidence: activity.confidence || 0.7,
      reasoning: activity.reasoning || 'Based on market analysis',
      targetPrice: activity.targetPrice,
      stopLoss: activity.stopLoss
    };
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <motion.div
        ref={cardRef}
        className={`relative w-full bg-card rounded-2xl shadow-2xl border-2 ${getSignificanceColor()} cursor-grab active:cursor-grabbing select-none tinder-card mobile-touch`}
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
              MONITOR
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
              INVESTIGATE
            </div>
          </div>
        )}

        {/* Card content */}
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {getActivityIcon()}
              <div>
                <div className="font-bold text-base capitalize">{activity.type}</div>
                <div className="text-sm text-muted-foreground">
                  {activity.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {activity.timestamp.toLocaleDateString()}
            </div>
          </div>

          {/* Token & Value */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl font-bold text-primary">
                {activity.token}
              </span>
              <span className="text-base font-bold">
                {activity.amount}
              </span>
            </div>
            <div className="text-base text-muted-foreground">
              Value: {formatValue(activity.usdValue)}
            </div>
          </div>

          {/* Transaction details */}
          <div className="space-y-2 mb-4">
            <div className="text-base font-semibold">Transaction Details</div>
            {activity.from && (
              <div className="text-sm">
                <span className="text-muted-foreground">From: </span>
                <span className="font-mono bg-muted px-2 py-1 rounded">
                  {activity.from.length > 10 ? `${activity.from.slice(0, 6)}...${activity.from.slice(-4)}` : activity.from}
                </span>
              </div>
            )}
            {activity.to && (
              <div className="text-sm">
                <span className="text-muted-foreground">To: </span>
                <span className="font-mono bg-muted px-2 py-1 rounded">
                  {activity.to.length > 10 ? `${activity.to.slice(0, 6)}...${activity.to.slice(-4)}` : activity.to}
                </span>
              </div>
            )}
          </div>

          {/* Significance */}
          <div className="mb-4">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold capitalize ${
              activity.significance === 'high' ? 'bg-red-100 text-red-700' :
              activity.significance === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {activity.significance} significance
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
