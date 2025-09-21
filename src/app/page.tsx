'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { FundingRateTable } from '@/components/FundingRateTable';
import { ComparisonTable } from '@/components/ComparisonTable';
import { ArbitrageCard } from '@/components/ArbitrageCard';
import { useFundingRates, useArbitrageOpportunities } from '@/hooks/useApi';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyArbitrage, setShowOnlyArbitrage] = useState(false);
  const [viewMode, setViewMode] = useState<'funding' | 'comparison'>('comparison');

  const { data: fundingData, isLoading: fundingLoading, error: fundingError } = useFundingRates(30000); // Update every 30s
  const { data: arbitrageData } = useArbitrageOpportunities(10, 30000);

  if (fundingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d1117]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading funding rates...</p>
        </div>
      </div>
    );
  }

  if (fundingError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d1117]">
        <div className="text-center text-red-400">
          <p className="text-xl mb-2">Error loading data</p>
          <p className="text-sm">Please check if the backend server is running</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Header lastUpdate={fundingData?.timestamp} />
      
      <main className="max-w-[1600px] mx-auto px-4 py-6">
        {/* Top Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-6 py-4">
            <p className="text-gray-400 text-sm mb-1">Total Symbols</p>
            <p className="text-2xl font-bold text-white">{fundingData?.symbols.length || 0}</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-6 py-4">
            <p className="text-gray-400 text-sm mb-1">Active Exchanges</p>
            <p className="text-2xl font-bold text-white">{Object.keys(fundingData?.exchanges || {}).length}</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-6 py-4">
            <p className="text-gray-400 text-sm mb-1">Arbitrage Opportunities</p>
            <p className="text-2xl font-bold text-green-400">{arbitrageData?.count || 0}</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-6 py-4">
            <p className="text-gray-400 text-sm mb-1">Best Spread</p>
            <p className="text-2xl font-bold text-yellow-400">
              {arbitrageData?.opportunities[0]?.spread 
                ? `${(arbitrageData.opportunities[0].spread / 100).toFixed(2)}%`
                : '-'
              }
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search symbols (e.g. BTC, ETH)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-lg focus:outline-none focus:border-blue-500 text-white w-64"
              />
              <div className="flex items-center gap-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOnlyArbitrage}
                    onChange={(e) => setShowOnlyArbitrage(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-300 text-sm">Show only arbitrage opportunities</span>
                </label>
                <div className="flex items-center bg-[#0d1117] rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('comparison')}
                    className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                      viewMode === 'comparison'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Price Comparison
                  </button>
                  <button
                    onClick={() => setViewMode('funding')}
                    className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                      viewMode === 'funding'
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Funding Only
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="text-gray-400">Low funding</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                <span className="text-gray-400">High funding</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                <span className="text-gray-400">Arbitrage</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Funding Rate Table - Takes 3/4 width on large screens */}
          <div className="lg:col-span-3">
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <h2 className="text-lg font-semibold text-white mb-4">
                {viewMode === 'comparison' ? 'Exchange Price & Funding Comparison' : 'Funding Rates by Exchange'}
              </h2>
              {fundingData && (
                viewMode === 'comparison' ? (
                  <ComparisonTable 
                    data={fundingData} 
                    searchQuery={searchQuery}
                  />
                ) : (
                  <FundingRateTable 
                    data={fundingData} 
                    searchQuery={searchQuery}
                  />
                )
              )}
            </div>
          </div>

          {/* Top Arbitrage Opportunities - Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <h2 className="text-lg font-semibold text-white mb-4">Top Arbitrage</h2>
              <div className="space-y-3">
                {arbitrageData?.opportunities.slice(0, 5).map((opportunity) => (
                  <div 
                    key={opportunity.symbol}
                    className="bg-[#0d1117] border border-[#30363d] rounded-lg p-3"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white font-medium">{opportunity.symbol}</span>
                      <span className="text-green-400 font-bold text-sm">
                        +{(opportunity.spread / 100).toFixed(3)}%
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 space-y-1">
                      <div className="flex justify-between">
                        <span>Long: {opportunity.exchanges.long.name}</span>
                        <span className="text-blue-400">
                          {(opportunity.exchanges.long.rate / 100).toFixed(4)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Short: {opportunity.exchanges.short.name}</span>
                        <span className="text-red-400">
                          {(opportunity.exchanges.short.rate / 100).toFixed(4)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {(!arbitrageData || arbitrageData.opportunities.length === 0) && (
                  <p className="text-gray-500 text-sm text-center py-4">
                    No arbitrage opportunities found
                  </p>
                )}
              </div>
            </div>

            {/* Additional Info Box */}
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 mt-4">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Info</h3>
              <div className="space-y-2 text-xs text-gray-400">
                <p>• Funding rates update every 60 seconds</p>
                <p>• All rates shown are annualized (x3)</p>
                <p>• Spread = Max Rate - Min Rate</p>
                <p>• Consider fees when arbitraging</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}