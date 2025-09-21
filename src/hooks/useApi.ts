import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export const useFundingRates = (refetchInterval = 60000) => {
  return useQuery({
    queryKey: ['funding-rates'],
    queryFn: api.funding.getAll,
    refetchInterval,
    refetchIntervalInBackground: true,
  });
};

export const useArbitrageOpportunities = (minSpread: number = 10, refetchInterval = 60000) => {
  return useQuery({
    queryKey: ['arbitrage', minSpread],
    queryFn: () => api.funding.getArbitrage(minSpread),
    refetchInterval,
    refetchIntervalInBackground: true,
  });
};

export const useBestOpportunity = (refetchInterval = 60000) => {
  return useQuery({
    queryKey: ['best-opportunity'],
    queryFn: api.funding.getBest,
    refetchInterval,
    refetchIntervalInBackground: true,
  });
};