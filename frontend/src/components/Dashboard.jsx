import React from 'react';
import { formatNumber, formatUsd } from '../api';

export default function Dashboard({ data }) {
  const summary = data?.summary || {};

  const items = [
    ['Model calls', formatNumber(summary.calls), 'Native inference spans'],
    ['Reported tokens', formatNumber(summary.tokens), `${formatNumber(summary.token_coverage)} calls with complete counts`],
    ['Estimated consumption', formatUsd(summary.estimated_usd), `${formatNumber(summary.priced_calls)} / ${formatNumber(summary.calls)} priced calls`],
    ['CO₂e estimate', summary.co2_kg == null ? '—' : `${formatNumber(summary.co2_kg)} kg`, 'Configured coefficients only'],
    ['Cache reuses', formatNumber(summary.cache_reuses), 'Real avoided provider calls'],
    ['Loop warnings', formatNumber(summary.loop_warnings), 'Repeated operations, not proof of waste'],
  ];

  return 
}
