import axios from 'axios';
import { FundingResponse, ArbitrageResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const api = {
  funding: {
    getAll: async (): Promise<FundingResponse> => {
      const { data } = await apiClient.get('/funding');
      return data;
    },
    
    getArbitrage: async (minSpread: number = 10): Promise<ArbitrageResponse> => {
      const { data } = await apiClient.get('/funding/arbitrage', {
        params: { minSpread }
      });
      return data;
    },
    
    getBest: async () => {
      const { data } = await apiClient.get('/funding/best');
      return data;
    }
  }
};