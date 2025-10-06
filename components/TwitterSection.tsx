'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Twitter, TrendingUp, Users, Heart, MessageCircle, Repeat2 } from 'lucide-react';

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

const mockTwitterPosts: TwitterPost[] = [
  {
    id: '1',
    author: 'Crypto Influencer',
    handle: '@crypto_guru',
    content: 'Just bought more $BTC at this dip. The ETF approval is going to send this to the moon! 🚀 #Bitcoin',
    token: 'BTC',
    sentiment: 'bullish',
    engagement: { likes: 15420, retweets: 3240, replies: 892 },
    timestamp: new Date('2024-01-15T14:30:00'),
  },
  {
    id: '2',
    author: 'DeFi Researcher',
    handle: '@defi_research',
    content: 'Ethereum L2 solutions are exploding. Polygon zkEVM mainnet is live and TVL is surging. $MATIC looking strong 📈',
    token: 'MATIC',
    sentiment: 'bullish',
    engagement: { likes: 8230, retweets: 1850, replies: 445 },
    timestamp: new Date('2024-01-15T12:15:00'),
  },
  {
    id: '3',
    author: 'Crypto Skeptic',
    handle: '@crypto_bear',
    content: 'Another day, another crypto project rug pull. When will people learn? Stay away from these scams. $SOL',
    token: 'SOL',
    sentiment: 'bearish',
    engagement: { likes: 5670, retweets: 1230, replies: 2341 },
    timestamp: new Date('2024-01-15T10:45:00'),
  },
];

export function TwitterSection() {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish':
        return 'border-l-green-400 bg-green-50';
      case 'bearish':
        return 'border-l-red-400 bg-red-50';
      default:
        return 'border-l-gray-400 bg-gray-50';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Twitter className="h-6 w-6 text-blue-500" />
          <h2 className="text-2xl font-bold text-primary">Twitter Buzz</h2>
        </div>
        <p className="text-muted-foreground">Real-time crypto discussions from X (Twitter)</p>
      </div>

      {mockTwitterPosts.map((post) => (
        <Card key={post.id} className={`${getSentimentColor(post.sentiment)} border-l-4`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Twitter className="h-4 w-4 text-blue-500" />
                </div>
                <div>
                  <div className="font-medium text-sm">{post.author}</div>
                  <div className="text-xs text-muted-foreground">{post.handle}</div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {post.timestamp.toLocaleDateString()}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-3">{post.content}</p>

            {post.token && (
              <Badge variant="outline" className="mb-3 text-xs">
                ${post.token}
              </Badge>
            )}

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                {formatNumber(post.engagement.likes)}
              </div>
              <div className="flex items-center gap-1">
                <Repeat2 className="h-3 w-3" />
                {formatNumber(post.engagement.retweets)}
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                {formatNumber(post.engagement.replies)}
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <Button size="sm" className="h-8 px-3 rounded-full bg-primary hover:bg-primary/90 text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                Follow Trend
              </Button>
              <Button size="sm" variant="outline" className="h-8 px-3 rounded-full text-xs">
                View Thread
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="text-center py-8">
        <p className="text-muted-foreground mb-4">More tweets loading...</p>
        <Button className="rounded-full">
          Load More
        </Button>
      </div>
    </div>
  );
}
