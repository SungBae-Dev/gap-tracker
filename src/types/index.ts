export interface FundingRate {
  symbol: string;
  rate: number;
  timestamp: number;
}

export interface ExchangeFundingRates {
  [exchange: string]: {
    [symbol: string]: number;
  };
}

export interface FundingResponse {
  symbols: string[];
  exchanges: {
    [key: string]: {
      name: string;
      id: string;
    };
  };
  funding_rates: ExchangeFundingRates;
  prices: {
    [exchange: string]: {
      [symbol: string]: {
        spot: number;
        futures: number;
        premium: number;
      };
    };
  };
  oi_rankings: {
    [symbol: string]: number;
  };
  timestamp: string;
}

export interface ArbitrageOpportunity {
  symbol: string;
  exchanges: {
    long: {
      name: string;
      rate: number;
    };
    short: {
      name: string;
      rate: number;
    };
  };
  spread: number;
  estimatedProfit: number;
}

export interface ArbitrageResponse {
  count: number;
  minSpread: number;
  opportunities: ArbitrageOpportunity[];
  timestamp: string;
}