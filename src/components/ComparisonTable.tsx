'use client';

import { FundingResponse } from '@/types';
import { useMemo, useState } from 'react';

interface Props {
  data: FundingResponse;
  searchQuery?: string;
}

export function ComparisonTable({ data, searchQuery = '' }: Props) {
  const [sortBy, setSortBy] = useState<'symbol' | 'premium' | 'funding'>('premium');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const exchangeIds = useMemo(
    () => Object.keys(data.exchanges).sort(),
    [data.exchanges]
  );

  // Debug: Check if price data exists
  console.log('Price data:', data.prices);
  console.log('Exchange IDs:', exchangeIds);

  const processedData = useMemo(() => {
    const symbols = data.symbols
      .filter(symbol => symbol.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(symbol => {
        const symbolData = {
          symbol,
          exchangeData: {} as Record<string, {
            fundingRate: number;
            spotPrice?: number;
            futuresPrice?: number;
            premium?: number;
          }>
        };

        exchangeIds.forEach(exchangeId => {
          symbolData.exchangeData[exchangeId] = {
            fundingRate: data.funding_rates[exchangeId]?.[symbol] || 0,
            spotPrice: data.prices?.[exchangeId]?.[symbol]?.spot,
            futuresPrice: data.prices?.[exchangeId]?.[symbol]?.futures,
            premium: data.prices?.[exchangeId]?.[symbol]?.premium
          };
        });

        return symbolData;
      });

    // Sort data
    return symbols.sort((a, b) => {
      if (sortBy === 'symbol') {
        return sortOrder === 'asc' 
          ? a.symbol.localeCompare(b.symbol)
          : b.symbol.localeCompare(a.symbol);
      }
      
      // For premium or funding sort, get max value across exchanges
      const getMaxValue = (item: typeof symbols[0], type: 'premium' | 'funding') => {
        const values = Object.values(item.exchangeData)
          .map(ex => type === 'premium' ? (ex.premium || 0) : ex.fundingRate)
          .filter(v => v !== 0);
        return Math.max(...values, 0);
      };

      const aValue = getMaxValue(a, sortBy as 'premium' | 'funding');
      const bValue = getMaxValue(b, sortBy as 'premium' | 'funding');
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
  }, [data, searchQuery, exchangeIds, sortBy, sortOrder]);

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatRate = (rate: number) => {
    return rate !== 0 ? `${(rate / 100).toFixed(4)}%` : '-';
  };

  const formatPrice = (price?: number) => {
    return price ? `$${price.toFixed(2)}` : '-';
  };

  const formatPremium = (premium?: number) => {
    if (!premium) return '-';
    const formatted = premium.toFixed(3);
    return premium >= 0 ? `+${formatted}%` : `${formatted}%`;
  };

  const getPremiumColor = (premium?: number) => {
    if (!premium) return 'text-gray-500';
    if (premium > 0.5) return 'text-red-500';
    if (premium > 0.2) return 'text-orange-400';
    if (premium < -0.5) return 'text-green-500';
    if (premium < -0.2) return 'text-blue-400';
    return 'text-gray-400';
  };

  const getFundingColor = (rate: number) => {
    if (rate > 10) return 'text-red-500';
    if (rate > 0) return 'text-orange-400';
    if (rate < -10) return 'text-green-500';
    if (rate < 0) return 'text-blue-400';
    return 'text-gray-500';
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[#30363d]">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#0d1117] border-b border-[#30363d]">
            <tr>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-[#161b22] transition-colors sticky left-0 bg-[#0d1117] z-10"
                onClick={() => toggleSort('symbol')}
              >
                <div className="flex items-center">
                  Symbol
                  {sortBy === 'symbol' && (
                    <span className="ml-2">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              {exchangeIds.map(exchangeId => (
                <th key={exchangeId} className="px-6 py-3 text-center" colSpan={4}>
                  <div className="text-xs font-medium text-gray-300 uppercase tracking-wider">
                    {data.exchanges[exchangeId].name}
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-1">
                    <div className="text-[10px] text-gray-500">Spot</div>
                    <div className="text-[10px] text-gray-500">Futures</div>
                    <div className="text-[10px] text-gray-500 cursor-pointer hover:text-gray-300"
                         onClick={() => toggleSort('premium')}>
                      Premium {sortBy === 'premium' && sortOrder === 'desc' && '↓'}
                    </div>
                    <div className="text-[10px] text-gray-500 cursor-pointer hover:text-gray-300"
                         onClick={() => toggleSort('funding')}>
                      Funding {sortBy === 'funding' && sortOrder === 'desc' && '↓'}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-[#0d1117] divide-y divide-[#21262d]">
            {processedData.map(({ symbol, exchangeData }) => {
              // Check if there's significant spread in funding or premium
              const fundingRates = Object.values(exchangeData).map(d => d.fundingRate).filter(r => r !== 0);
              const premiums = Object.values(exchangeData).map(d => d.premium || 0).filter(p => p !== 0);
              
              const maxFunding = Math.max(...fundingRates, 0);
              const minFunding = Math.min(...fundingRates, Infinity);
              const fundingSpread = maxFunding - minFunding;
              
              const maxPremium = Math.max(...premiums, -Infinity);
              const minPremium = Math.min(...premiums, Infinity);
              const premiumSpread = Math.abs(maxPremium - minPremium);

              const hasSignificantSpread = fundingSpread > 20 || premiumSpread > 0.5;

              return (
                <tr key={symbol} className={`hover:bg-[#161b22] transition-colors ${hasSignificantSpread ? 'bg-[#0d1417]' : ''}`}>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-100 sticky left-0 bg-[#0d1117] z-10">
                    {symbol}
                  </td>
                  {exchangeIds.map(exchangeId => {
                    const data = exchangeData[exchangeId];
                    const isMaxFunding = data.fundingRate === maxFunding && data.fundingRate > 0;
                    const isMinFunding = data.fundingRate === minFunding && data.fundingRate > 0;
                    const isMaxPremium = data.premium === maxPremium && data.premium;
                    const isMinPremium = data.premium === minPremium && data.premium;
                    
                    return (
                      <td key={exchangeId} className="px-6 py-3">
                        <div className="grid grid-cols-4 gap-2 text-xs font-mono">
                          <div className="text-gray-300">
                            {formatPrice(data.spotPrice)}
                          </div>
                          <div className="text-gray-300">
                            {formatPrice(data.futuresPrice)}
                          </div>
                          <div className={`${getPremiumColor(data.premium)} ${isMaxPremium || isMinPremium ? 'font-semibold' : ''}`}>
                            {formatPremium(data.premium)}
                          </div>
                          <div className={`${getFundingColor(data.fundingRate)} ${isMaxFunding || isMinFunding ? 'font-semibold' : ''}`}>
                            {formatRate(data.fundingRate)}
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}