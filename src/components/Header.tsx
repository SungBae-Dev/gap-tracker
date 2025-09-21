'use client';

import { useEffect, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

interface Props {
  lastUpdate?: string;
}

export function Header({ lastUpdate }: Props) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-[#161b22] border-b border-[#30363d]">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-8">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-3xl">📊</span>
                Funding Arbitrage Platform
              </h1>
            </div>
            
            <nav>
              <ul className="flex items-center space-x-6">
                <li>
                  <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/api-docs" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                    API Docs
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-gray-400">Last Update</p>
              <p className="text-sm font-medium text-white">
                {lastUpdate ? formatDistanceToNow(new Date(lastUpdate), { addSuffix: true }) : '-'}
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-xs text-gray-400">Current Time</p>
              <p className="text-sm font-mono font-medium text-white">
                {currentTime.toLocaleTimeString()}
              </p>
            </div>
            
            <div className="pl-4 border-l border-[#30363d]">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}