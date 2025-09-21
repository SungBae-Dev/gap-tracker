'use client';

import { FundingResponse } from '@/types';
import { formatRateWithSign, getRateColor } from '@/lib/utils';
import { useMemo, useState } from 'react';

interface Props {
  data: FundingResponse;
  searchQuery?: string;
}

export function FundingRateTable({ data, searchQuery = '' }: Props) {
  const [sortBy, setSortBy] = useState<'symbol' | 'spread'>('spread');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const exchangeIds = useMemo(
    () => Object.keys(data.exchanges).sort(),
    [data.exchanges]
  );

  const processedSymbols = useMemo(() => {
    const symbols = data.symbols
      .filter(symbol => symbol.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(symbol => {
        const rates = exchangeIds.map(id => data.funding_rates[id]?.[symbol] || 0);
        const validRates = rates.filter(r => r !== 0);
        const maxRate = Math.max(...validRates, 0);
        const minRate = Math.min(...validRates.filter(r => r > 0), Infinity);
        const spread = validRates.length >= 2 ? maxRate - minRate : 0;

        return {
          symbol,
          spread,
          rates: exchangeIds.reduce((acc, id) => {
            acc[id] = data.funding_rates[id]?.[symbol] || 0;
            return acc;
          }, {} as Record<string, number>)
        };
      });

    // Sort symbols
    return symbols.sort((a, b) => {
      if (sortBy === 'symbol') {
        return sortOrder === 'asc' 
          ? a.symbol.localeCompare(b.symbol)
          : b.symbol.localeCompare(a.symbol);
      } else {
        return sortOrder === 'asc' ? a.spread - b.spread : b.spread - a.spread;
      }
    });
  }, [data.symbols, searchQuery, exchangeIds, data.funding_rates, sortBy, sortOrder]);

  const toggleSort = (field: 'symbol' | 'spread') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[#30363d]">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#0d1117] border-b border-[#30363d]">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-[#161b22] transition-colors"
                onClick={() => toggleSort('symbol')}
              >
                <div className="flex items-center">
                  Symbol
                  {sortBy === 'symbol' && (
                    <span className="ml-2">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">
                OI Rank
              </th>
              {exchangeIds.map(exchangeId => (
                <th key={exchangeId} className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <div className="flex flex-col items-center">
                    <span>{data.exchanges[exchangeId].name}</span>
                    <span className="text-[10px] text-gray-500 font-normal mt-0.5">PERP</span>
                  </div>
                </th>
              ))}
              <th 
                className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-[#161b22] transition-colors"
                onClick={() => toggleSort('spread')}
              >
                <div className="flex items-center justify-center">
                  Max Arb
                  {sortBy === 'spread' && (
                    <span className="ml-2">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-[#0d1117] divide-y divide-[#21262d]">
            {processedSymbols.map((item) => {
              const hasArbitrage = item.spread > 10;
              
              return (
                <tr key={item.symbol} className={`hover:bg-[#161b22] transition-colors ${hasArbitrage ? 'bg-[#0d1417]' : ''}`}>
                  <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-100">
                    {item.symbol}
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
                    {data.oi_rankings[item.symbol] || '-'}
                  </td>
                  {exchangeIds.map(exchangeId => {
                    const rate = item.rates[exchangeId];
                    const isMax = rate > 0 && rate === Math.max(...Object.values(item.rates));
                    const isMin = rate > 0 && rate === Math.min(...Object.values(item.rates).filter(r => r > 0));
                    
                    return (
                      <td 
                        key={exchangeId} 
                        className={`px-6 py-3 whitespace-nowrap text-sm text-center font-mono ${
                          isMax ? 'bg-red-900/20' : isMin ? 'bg-green-900/20' : ''
                        }`}
                      >
                        <span className={getRateColor(rate)}>
                          {rate !== 0 ? formatRateWithSign(rate) : '-'}
                        </span>
                      </td>
                    );
                  })}
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-center font-mono">
                    {item.spread > 0 ? (
                      <span className={`font-semibold ${
                        item.spread > 100 ? 'text-green-400 text-base' : 
                        item.spread > 50 ? 'text-green-400' : 
                        item.spread > 20 ? 'text-yellow-400' : 
                        'text-gray-400'
                      }`}>
                        {formatRateWithSign(item.spread)}
                      </span>
                    ) : (
                      <span className="text-gray-600">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}