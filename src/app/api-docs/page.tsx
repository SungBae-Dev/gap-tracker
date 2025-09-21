import { Header } from '@/components/Header';

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">API Documentation</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-300 mb-4">
            The Funding Rate API provides real-time cryptocurrency funding rates across multiple exchanges.
            All endpoints are publicly accessible without authentication.
          </p>
          <div className="bg-gray-900 rounded p-4">
            <p className="text-sm text-gray-400 mb-1">Base URL</p>
            <code className="text-green-400">https://your-domain.com/api</code>
          </div>
        </div>

        <div className="space-y-8">
          {/* Get All Funding Rates */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Get All Funding Rates</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">Endpoint</p>
                <div className="bg-gray-900 rounded p-3">
                  <code className="text-green-400">GET /funding</code>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-400 mb-2">Description</p>
                <p className="text-gray-300">
                  Returns funding rates for all supported symbols across all exchanges.
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400 mb-2">Response Example</p>
                <pre className="bg-gray-900 rounded p-4 overflow-x-auto text-sm">
{`{
  "symbols": ["BTCUSDT", "ETHUSDT", ...],
  "exchanges": {
    "binance": {
      "name": "Binance",
      "id": "binance"
    },
    ...
  },
  "funding_rates": {
    "binance": {
      "BTCUSDT": 15,
      "ETHUSDT": 12,
      ...
    },
    ...
  },
  "oi_rankings": {
    "BTCUSDT": 1,
    "ETHUSDT": 2,
    ...
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Get Arbitrage Opportunities */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Get Arbitrage Opportunities</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">Endpoint</p>
                <div className="bg-gray-900 rounded p-3">
                  <code className="text-green-400">GET /funding/arbitrage</code>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-400 mb-2">Query Parameters</p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-2">Parameter</th>
                      <th className="text-left py-2">Type</th>
                      <th className="text-left py-2">Default</th>
                      <th className="text-left py-2">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2"><code>minSpread</code></td>
                      <td className="py-2 text-gray-400">number</td>
                      <td className="py-2 text-gray-400">10</td>
                      <td className="py-2 text-gray-400">Minimum spread in basis points</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <p className="text-sm text-gray-400 mb-2">Response Example</p>
                <pre className="bg-gray-900 rounded p-4 overflow-x-auto text-sm">
{`{
  "count": 5,
  "minSpread": 10,
  "opportunities": [
    {
      "symbol": "BTCUSDT",
      "exchanges": {
        "long": {
          "name": "Binance",
          "rate": -20
        },
        "short": {
          "name": "Bybit",
          "rate": 30
        }
      },
      "spread": 50,
      "estimatedProfit": 150
    },
    ...
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Get Best Opportunity */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Get Best Opportunity</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">Endpoint</p>
                <div className="bg-gray-900 rounded p-3">
                  <code className="text-green-400">GET /funding/best</code>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-400 mb-2">Description</p>
                <p className="text-gray-300">
                  Returns the single best arbitrage opportunity based on spread.
                </p>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Notes</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>All funding rates are multiplied by 10,000 for precision</li>
              <li>Data is updated every 60 seconds</li>
              <li>Currently no rate limits are in place</li>
              <li>1-hour funding intervals are multiplied by 8 for comparison</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}