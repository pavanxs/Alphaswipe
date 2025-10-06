'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Wallet, TrendingUp, TrendingDown, DollarSign, Settings, LogOut, RefreshCw } from 'lucide-react';

// Combined portfolio interface
interface PortfolioItem {
  token: string;
  tokenSymbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  newsCount?: number;
  source?: 'news' | 'twitter' | 'onchain';
}

export function AccountSection() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [sessionPortfolio, setSessionPortfolio] = useState<PortfolioItem[]>([]);
  const [followedTrends, setFollowedTrends] = useState<string[]>([]);
  const [monitoredTokens, setMonitoredTokens] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load data from localStorage or initialize with sample data
  useEffect(() => {
    loadAccountData();
  }, []);

  const loadAccountData = () => {
    setIsLoading(true);

    // Simulate loading from localStorage or API
    setTimeout(() => {
      // Sample portfolio data
      setPortfolio([
        {
          token: 'Bitcoin',
          tokenSymbol: 'BTC',
          quantity: 0.5,
          averagePrice: 45000,
          currentPrice: 52000,
          newsCount: 5,
          source: 'news'
        },
        {
          token: 'Ethereum',
          tokenSymbol: 'ETH',
          quantity: 2.1,
          averagePrice: 2800,
          currentPrice: 3200,
          newsCount: 3,
          source: 'news'
        },
        {
          token: 'Cardano',
          tokenSymbol: 'ADA',
          quantity: 1500,
          averagePrice: 0.45,
          currentPrice: 0.52,
          newsCount: 2,
          source: 'news'
        }
      ]);

      // Sample session data
      setSessionPortfolio([
        {
          token: 'Solana',
          tokenSymbol: 'SOL',
          quantity: 5,
          averagePrice: 95,
          currentPrice: 110,
          newsCount: 1,
          source: 'news'
        }
      ]);

      // Sample followed trends
      setFollowedTrends(['MATIC', 'LINK', 'UNI']);

      // Sample monitored tokens
      setMonitoredTokens(['ETH', 'BTC', 'AVAX']);

      setIsLoading(false);
    }, 1000);
  };

  const getTotalPortfolioValue = () => {
    return portfolio.reduce((total, item) => total + (item.quantity * item.currentPrice), 0);
  };

  const getTotalGainLoss = () => {
    return portfolio.reduce((total, item) => {
      const invested = item.quantity * item.averagePrice;
      const current = item.quantity * item.currentPrice;
      return total + (current - invested);
    }, 0);
  };

  const getTopPerformer = () => {
    if (portfolio.length === 0) return null;
    return portfolio.reduce((best, current) => {
      const bestGain = (best.currentPrice - best.averagePrice) / best.averagePrice;
      const currentGain = (current.currentPrice - current.averagePrice) / current.averagePrice;
      return currentGain > bestGain ? current : best;
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Wallet className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-primary">Account Dashboard</h2>
        </div>
        <p className="text-muted-foreground">Your portfolio and trading activity</p>
      </div>

      {/* Portfolio Overview */}
      <Card className="bg-card/50 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Wallet className="h-5 w-5" />
            Portfolio Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Total Value</div>
              <div className="text-2xl font-bold text-primary">
                {formatCurrency(getTotalPortfolioValue())}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total P&L</div>
              <div className={`text-2xl font-bold ${getTotalGainLoss() >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatCurrency(getTotalGainLoss())}
              </div>
            </div>
          </div>

          {getTopPerformer() && (
            <div className="mb-4">
              <div className="text-sm text-muted-foreground mb-1">Top Performer</div>
              <Badge variant="outline" className="text-green-400 border-green-400">
                {getTopPerformer()?.tokenSymbol} {formatPercentage(((getTopPerformer()!.currentPrice - getTopPerformer()!.averagePrice) / getTopPerformer()!.averagePrice) * 100)}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current Holdings */}
      <Card className="bg-card/50 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5" />
            Current Holdings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {portfolio.length > 0 ? (
            <div className="space-y-3">
              {portfolio.map((item) => {
                const gainLoss = (item.currentPrice - item.averagePrice) * item.quantity;
                const gainLossPercent = ((item.currentPrice - item.averagePrice) / item.averagePrice) * 100;

                return (
                  <div key={item.tokenSymbol} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{item.tokenSymbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <div className="font-medium">{item.token}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.quantity} {item.tokenSymbol} @ {formatCurrency(item.averagePrice)} avg
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(item.quantity * item.currentPrice)}</div>
                      <div className={`text-xs ${gainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {formatPercentage(gainLossPercent)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Wallet className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No holdings yet</p>
              <p className="text-sm">Start trading to build your portfolio</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session Picks */}
      {sessionPortfolio.length > 0 && (
        <Card className="bg-card/50 border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <RefreshCw className="h-5 w-5" />
              Session Picks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sessionPortfolio.map((item) => (
                <div key={item.tokenSymbol} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-blue-600">{item.tokenSymbol.slice(0, 2)}</span>
                    </div>
                    <div>
                      <div className="font-medium">{item.token}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.quantity} {item.tokenSymbol}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" className="h-8 px-3 rounded-full">
                    Add to Portfolio
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Followed Trends */}
      {followedTrends.length > 0 && (
        <Card className="bg-card/50 border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5" />
              Followed Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {followedTrends.map(token => (
                <Badge key={token} variant="outline" className="text-blue-400 border-blue-400">
                  ${token}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monitored Tokens */}
      {monitoredTokens.length > 0 && (
        <Card className="bg-card/50 border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <DollarSign className="h-5 w-5" />
              Monitored Tokens
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {monitoredTokens.map(token => (
                <Badge key={token} variant="outline" className="text-green-400 border-green-400">
                  {token}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Account Actions */}
      <Card className="bg-card/50 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Settings className="h-5 w-5" />
            Account Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12 rounded-full">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" className="h-12 rounded-full">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Refresh Button */}
      <div className="text-center">
        <Button onClick={loadAccountData} disabled={isLoading} className="rounded-full">
          {isLoading ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Refreshing...
            </>
          ) : (
            'Refresh Account Data'
          )}
        </Button>
      </div>
    </div>
  );
}
