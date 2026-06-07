import React from 'react';

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="glass-card overflow-hidden h-full flex flex-col animate-pulse">
      <div className="relative aspect-square bg-white/5" />
      <div className="p-6 flex-1 flex flex-col">
        <div className="h-3 w-1/4 bg-holographic-cyan/20 rounded mb-3" />
        <div className="h-6 w-3/4 bg-white/10 rounded mb-2" />
        <div className="h-6 w-1/2 bg-white/10 rounded mb-4" />
        <div className="mt-auto flex items-center justify-between">
          <div className="h-7 w-1/4 bg-white/20 rounded-lg" />
        </div>
      </div>
    </div>
  );
};
