
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="py-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
            <Icon name="banana" className="w-8 h-8 text-yellow-300" />
            <h1 className="text-4xl font-bold tracking-tighter text-brand-text-primary">
                Nano Banana AI Prompts
            </h1>
        </div>
      <p className="text-lg text-brand-text-secondary">Transform your photos with a spark of AI creativity.</p>
    </header>
  );
};
