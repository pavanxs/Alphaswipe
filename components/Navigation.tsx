'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Newspaper, Twitter, Activity, User } from 'lucide-react';

type Section = 'news' | 'twitter' | 'onchain' | 'account';

interface NavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

export function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const sections = [
    { id: 'news' as Section, label: 'News', icon: Newspaper, description: 'Crypto news & articles' },
    { id: 'twitter' as Section, label: 'Twitter', icon: Twitter, description: 'Social media buzz' },
    { id: 'onchain' as Section, label: 'On-chain', icon: Activity, description: 'Blockchain activity' },
    { id: 'account' as Section, label: 'Account', icon: User, description: 'Portfolio & settings' },
  ];

  return (
    <div className="w-full max-w-md mx-auto mb-6">
      <div className="text-center mb-4">
        <p className="text-sm text-muted-foreground">
          {sections.find(s => s.id === activeSection)?.description}
        </p>
      </div>
    </div>
  );

  // Bottom navigation will be rendered in the main component
}
