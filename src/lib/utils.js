import { SITE_CONFIG } from '@/data/site';

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatUsd(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatBdtFromUsd(usdAmount, rate = SITE_CONFIG.exchangeRateUsdToBdt) {
  if (typeof usdAmount !== 'number' || Number.isNaN(usdAmount)) return '';
  const bdt = Math.round(usdAmount * rate);
  return `BDT ${formatBdtNumber(bdt)}`;
}

export function formatBdtNumber(bdtAmount) {
  if (typeof bdtAmount !== 'number' || Number.isNaN(bdtAmount)) return '';
  // Format with South Asian / Bangladeshi digit grouping (e.g. 4,56,000)
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(bdtAmount);
}

export function formatBdtLakh(bdtAmount) {
  if (typeof bdtAmount !== 'number' || Number.isNaN(bdtAmount)) return '';
  const lakhs = bdtAmount / 100000;
  return `BDT ${lakhs.toFixed(1)} Lakh`;
}

export function usdRangeToBdtLabel(minUsd, maxUsd) {
  const minBdt = Math.round(minUsd * SITE_CONFIG.exchangeRateUsdToBdt);
  const maxBdt = Math.round(maxUsd * SITE_CONFIG.exchangeRateUsdToBdt);
  return `${formatBdtLakh(minBdt)} – ${formatBdtLakh(maxBdt)}`;
}
