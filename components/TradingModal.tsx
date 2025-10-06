'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, AlertCircle, Wallet, PieChart, CheckCircle, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { HARDCODED_WALLET_ADDRESS, DEFAULT_NETWORK, DEFAULT_COIN, getSettleAddress } from '@/lib/hardcodedvalues';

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

interface TradingModalProps {
  isOpen: boolean;
  onClose: () => void;
  coinData?: {
    coin: string;
    name: string;
    network: string;
    action: 'buy' | 'sell';
    confidence: number;
    reasoning: string;
    targetPrice?: number;
    stopLoss?: number;
  };
  onConfirm: (allocation: number) => void;
  onSwapSuccess?: (swapResult: SwapResponse) => void;
}

export function TradingModal({ isOpen, onClose, coinData, onConfirm, onSwapSuccess }: TradingModalProps) {
  const [allocation, setAllocation] = useState([20]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [swapResult, setSwapResult] = useState<SwapResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setAllocation([20]);
      setIsExecuting(false);
      setIsSuccess(false);
      setSwapResult(null);
      setError(null);
    }
  }, [isOpen]);

  const getUserIP = async (): Promise<string> => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error('Failed to fetch user IP:', error);
      return '127.0.0.1'; // Fallback IP
    }
  };

  if (!coinData) return null;

  const isBuy = coinData.action === 'buy';
  const confidencePercentage = Math.round(coinData.confidence * 100);

  const handleConfirm = async () => {
    if (!coinData) return;

    setIsExecuting(true);
    setError(null);

    try {
      const userIP = await getUserIP();

      // For buy: deposit USDC on Base, settle the target coin
      // For sell: deposit the target coin, settle USDC on Base
      const depositCoin = isBuy ? DEFAULT_COIN : coinData.coin.toLowerCase();
      const settleCoin = isBuy ? coinData.coin.toLowerCase() : DEFAULT_COIN;
      const depositNetwork = isBuy ? DEFAULT_NETWORK : coinData.network?.toLowerCase();
      const settleNetwork = isBuy ? coinData.network?.toLowerCase() : DEFAULT_NETWORK;

      const requestBody: any = {
        settleAddress: getSettleAddress(settleCoin),
        depositCoin,
        settleCoin,
        affiliateId: 'WnsGRWBkq', // Default affiliate ID
      };

      // Only include network parameters for tokens, not for native coins like BTC
      // Native coins that shouldn't have network parameters: BTC, ETH, LTC, BCH, etc.
      const nativeCoins = ['btc', 'eth', 'ltc', 'bch', 'dash', 'zec'];
      const isNativeCoin = (coin: string) => nativeCoins.includes(coin.toLowerCase());

      if (depositNetwork && !isNativeCoin(depositCoin)) {
        requestBody.depositNetwork = depositNetwork;
      }
      if (settleNetwork && !isNativeCoin(settleCoin)) {
        requestBody.settleNetwork = settleNetwork;
      }

      console.log('Creating swap with params:', requestBody);

      const response = await fetch('https://sideshift.ai/api/v2/shifts/variable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-sideshift-secret': process.env.NEXT_PUBLIC_SIDESHIFT_SECRET || '',
          'x-user-ip': userIP,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const result: SwapResponse = await response.json();
      console.log('Swap created successfully:', result);

      setSwapResult(result);

      // Call the success callback with swap result
      if (onSwapSuccess) {
        onSwapSuccess(result);
      }

      setIsSuccess(true);

      // Auto close after success
      setTimeout(() => {
        onConfirm(allocation[0]);
        onClose();
      }, 1500);

    } catch (err) {
      console.error('Swap creation failed:', err);
      setError(err instanceof Error ? err.message : 'Failed to create swap');
      setIsExecuting(false);
    }
  };

  const getRiskColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600 bg-green-100';
    if (confidence >= 0.6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            {isBuy ? (
              <TrendingUp className="h-5 w-5 text-green-600" />
            ) : (
              <TrendingDown className="h-5 w-5 text-red-600" />
            )}
            {isBuy ? 'Buy' : 'Sell'} {coinData.coin}
          </DialogTitle>
          <DialogDescription>
            Trading recommendation for {coinData.name} on {coinData.network}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Coin Info */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg">{coinData.coin}</h3>
              <Badge variant={isBuy ? 'default' : 'destructive'}>
                {isBuy ? 'BUY SIGNAL' : 'SELL SIGNAL'}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {coinData.name} • {coinData.network.toUpperCase()} Network
            </p>

            {/* Confidence Level */}
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm font-medium">Confidence:</span>
              <Badge className={getRiskColor(coinData.confidence)}>
                {confidencePercentage}%
              </Badge>
            </div>

          </div>


          {/* Portfolio Allocation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              <label className="text-sm font-medium">
                Portfolio Allocation: {allocation[0]}%
              </label>
            </div>

            <Slider
              value={allocation}
              onValueChange={setAllocation}
              max={100}
              min={1}
              step={1}
              className="w-full"
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1%</span>
              <span>50%</span>
              <span>100%</span>
            </div>

            <div className="bg-muted/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="h-4 w-4" />
                <span className="text-sm font-medium">Allocation Breakdown</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Current Position:</span>
                  <span className="font-mono">0%</span>
                </div>
                <div className="flex justify-between">
                  <span>New Allocation:</span>
                  <span className={`font-mono ${isBuy ? 'text-green-600' : 'text-red-600'}`}>
                    {isBuy ? '+' : '-'}{allocation[0]}%
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span className={`font-mono ${isBuy ? 'text-green-600' : 'text-red-600'}`}>
                    {isBuy ? allocation[0] : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>


          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <span className="font-semibold text-red-800">Swap Creation Failed</span>
              </div>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

        </div>

        <DialogFooter>
          {!isSuccess && !error && (
            <Button variant="outline" onClick={onClose} disabled={isExecuting}>
              Cancel
            </Button>
          )}

          {error && (
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          )}

          {isSuccess ? (
            <Button className="bg-green-600 hover:bg-green-700" onClick={onClose}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Done
            </Button>
          ) : !error ? (
            <Button
              onClick={handleConfirm}
              disabled={isExecuting}
              className={isBuy ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
            >
              {isExecuting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating Swap...
                </>
              ) : (
                <>
                  <DollarSign className="h-4 w-4 mr-2" />
                  Confirm {isBuy ? 'Buy' : 'Sell'} {allocation[0]}%
                </>
              )}
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
