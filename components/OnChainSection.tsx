'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Activity, TrendingUp, ArrowUpRight, ArrowDownRight, Wallet, Zap } from 'lucide-react';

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

const mockOnChainActivities: OnChainActivity[] = [
  {
    id: '1',
    type: 'swap',
    token: 'ETH',
    amount: '150.5 ETH',
    usdValue: 285000,
    from: '0x1234...5678',
    to: '0xabcd...efgh',
    txHash: '0x1234567890abcdef',
    timestamp: new Date('2024-01-15T16:30:00'),
    significance: 'high',
  },
  {
    id: '2',
    type: 'transfer',
    token: 'USDC',
    amount: '1,250,000 USDC',
    usdValue: 1250000,
    from: 'Binance',
    to: '0xwhale...1234',
    txHash: '0xabcdef1234567890',
    timestamp: new Date('2024-01-15T16:15:00'),
    significance: 'high',
  },
  {
    id: '3',
    type: 'mint',
    token: 'UNI-V2',
    amount: '5,000 UNI-V2',
    usdValue: 45000,
    to: '0xdefi...user',
    txHash: '0x7890abcdef123456',
    timestamp: new Date('2024-01-15T15:45:00'),
    significance: 'medium',
  },
  {
    id: '4',
    type: 'burn',
    token: 'SHIB',
    amount: '100B SHIB',
    usdValue: 850,
    from: '0xburn...addr',
    txHash: '0x456789abcdef1230',
    timestamp: new Date('2024-01-15T15:30:00'),
    significance: 'low',
  },
];

export function OnChainSection() {
  const getActivityIcon = (type: string) => {
    switch (type) {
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

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high':
        return 'border-l-red-400 bg-red-50';
      case 'medium':
        return 'border-l-yellow-400 bg-yellow-50';
      case 'low':
        return 'border-l-gray-400 bg-gray-50';
      default:
        return 'border-l-gray-400 bg-gray-50';
    }
  };

  const formatValue = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return `$${value}`;
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Activity className="h-6 w-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-primary">On-Chain Activity</h2>
        </div>
        <p className="text-muted-foreground">Real-time blockchain transactions and events</p>
      </div>

      {mockOnChainActivities.map((activity) => (
        <Card key={activity.id} className={`${getSignificanceColor(activity.significance)} border-l-4`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getActivityIcon(activity.type)}
                <div>
                  <div className="font-medium text-sm capitalize">{activity.type}</div>
                  <div className="text-xs text-muted-foreground">
                    {activity.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className="text-xs">
                {activity.significance.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{activity.token}</span>
                <span className="text-sm font-bold">{activity.amount}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Value: {formatValue(activity.usdValue)}
              </div>
            </div>

            {(activity.from || activity.to) && (
              <div className="space-y-1 mb-3 text-xs">
                {activity.from && (
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">From:</span>
                    <span className="font-mono bg-muted px-1 py-0.5 rounded">
                      {activity.from}
                    </span>
                  </div>
                )}
                {activity.to && (
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">To:</span>
                    <span className="font-mono bg-muted px-1 py-0.5 rounded">
                      {activity.to}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <Button size="sm" className="h-8 px-3 rounded-full bg-primary hover:bg-primary/90 text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                Follow
              </Button>
              <Button size="sm" variant="outline" className="h-8 px-3 rounded-full text-xs">
                <Wallet className="h-3 w-3 mr-1" />
                View Tx
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="text-center py-8">
        <p className="text-muted-foreground mb-4">Monitoring blockchain activity...</p>
        <Button className="rounded-full">
          Load More
        </Button>
      </div>
    </div>
  );
}
