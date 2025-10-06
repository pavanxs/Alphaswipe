'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Navigation } from '@/components/Navigation';
import { BottomNavigation } from '@/components/BottomNavigation';
import { TinderStack } from '@/components/TinderStack';
import { TwitterTinderStack } from '@/components/TwitterTinderStack';
import { OnChainTinderStack } from '@/components/OnChainTinderStack';
import { AccountSection } from '@/components/AccountSection';
import { SwapDetails } from '@/components/SwapDetails';

type Section = 'news' | 'twitter' | 'onchain' | 'account' | 'swap';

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

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('news');
  const [currentSwapResult, setCurrentSwapResult] = useState<SwapResponse | null>(null);

  const handleSwapSuccess = (swapResult: SwapResponse) => {
    setCurrentSwapResult(swapResult);
    setActiveSection('swap');
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'news':
        return <TinderStack onSwapSuccess={handleSwapSuccess} />;
      case 'twitter':
        return <TwitterTinderStack onSwapSuccess={handleSwapSuccess} />;
      case 'onchain':
        return <OnChainTinderStack onSwapSuccess={handleSwapSuccess} />;
      case 'account':
        return <AccountSection />;
      case 'swap':
        return currentSwapResult ? (
          <SwapDetails
            swapResult={currentSwapResult}
            onClose={() => {
              setCurrentSwapResult(null);
              setActiveSection('news');
            }}
            onBack={() => setActiveSection('news')}
          />
        ) : null;
      default:
        return <TinderStack onSwapSuccess={handleSwapSuccess} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto p-4 pb-24">
        {/* Logo */}
        <div className="text-center mb-6">
          <Image
            src="/image.png"
            alt="AlphaSwipe Logo"
            width={64}
            height={64}
            className="mx-auto"
          />
        </div>

        {/* Navigation */}
        <Navigation activeSection={activeSection} />

        {/* Content */}
        <div className="mobile-hide-scrollbar">
          {renderSection()}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation activeSection={activeSection} onSectionChange={setActiveSection} />
    </div>
  );
}
