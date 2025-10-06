'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Newspaper, Twitter, Activity, User } from 'lucide-react';

type Section = 'news' | 'twitter' | 'onchain' | 'account' | 'swap';

interface BottomNavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

export function BottomNavigation({ activeSection, onSectionChange }: BottomNavigationProps) {
  const sections = [
    { id: 'news' as Section, label: 'News', icon: Newspaper },
    { id: 'twitter' as Section, label: 'Twitter', icon: Twitter },
    { id: 'onchain' as Section, label: 'On-chain', icon: Activity },
    { id: 'account' as Section, label: 'Account', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 safe-area-pb">
      <div className="max-w-md mx-auto">
        <div className="grid grid-cols-4 gap-1 p-2">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;

            return (
              <Button
                key={section.id}
                variant={isActive ? "default" : "ghost"}
                size="lg"
                onClick={() => onSectionChange(section.id)}
                className={`h-16 rounded-xl font-bold transition-all ${
                  isActive
                    ? 'bg-muted/50 text-foreground border border-border/20'
                    : 'hover:bg-muted/30'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <Icon className="h-6 w-6" />
                  <span className="text-sm font-semibold">{section.label}</span>
                </div>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
