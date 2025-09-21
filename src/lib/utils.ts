import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRate(rate: number): string {
  return `${(rate / 100).toFixed(4)}%`;
}

export function formatRateWithSign(rate: number): string {
  const formatted = formatRate(rate);
  return rate >= 0 ? `+${formatted}` : formatted;
}

export function getRateColor(rate: number): string {
  if (rate > 10) return 'text-red-500';
  if (rate > 0) return 'text-orange-500';
  if (rate < -10) return 'text-green-500';
  if (rate < 0) return 'text-blue-500';
  return 'text-gray-500';
}

export function getSpreadColor(spread: number): string {
  if (spread > 100) return 'text-green-600 font-bold';
  if (spread > 50) return 'text-green-500';
  if (spread > 20) return 'text-yellow-500';
  return 'text-gray-500';
}