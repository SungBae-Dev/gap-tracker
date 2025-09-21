'use client';

import { ArbitrageOpportunity } from '@/types';
import { formatRateWithSign } from '@/lib/utils';

interface Props {
  opportunity: ArbitrageOpportunity;
}

export function ArbitrageCard({ opportunity }: Props) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">{opportunity.symbol}</h3>
        <span className="text-2xl font-mono font-bold text-green-400">
          {formatRateWithSign(opportunity.spread)}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 rounded p-3">
          <p className="text-xs text-gray-400 mb-1">Long (Lower Rate)</p>
          <p className="font-semibold">{opportunity.exchanges.long.name}</p>
          <p className="text-sm font-mono text-blue-400">
            {formatRateWithSign(opportunity.exchanges.long.rate)}
          </p>
        </div>
        
        <div className="bg-gray-900 rounded p-3">
          <p className="text-xs text-gray-400 mb-1">Short (Higher Rate)</p>
          <p className="font-semibold">{opportunity.exchanges.short.name}</p>
          <p className="text-sm font-mono text-red-400">
            {formatRateWithSign(opportunity.exchanges.short.rate)}
          </p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Est. Daily Profit</span>
          <span className="text-lg font-mono font-semibold text-green-400">
            {formatRateWithSign(opportunity.estimatedProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}