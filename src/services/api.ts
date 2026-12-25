import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
   timeout: 60000, // 60-second timeout to allow for Render cold starts
});

export const getDashboardData = async (crop?: string, region?: string) => {
  const params = new URLSearchParams();
  params.append('year', '2026');
  params.append('quarter', 'Q3');
  if (crop && crop !== 'All') params.append('crop', crop);
  if (region && region !== 'All') params.append('region', region);

  const qs = params.toString();

  const [overview, chart, spending, transactions] = await Promise.all([
    api.get(`/dashboard/overview?${qs}`),
    api.get(`/dashboard/income-expenses?${qs}`),
    api.get(`/dashboard/spending-control?year=2026&quarter=Q3`),
    api.get(`/dashboard/recent-transactions?${qs}`),
  ]);

  return {
    overview: overview.data,
    chartData: chart.data,
    spending: spending.data,
    transactions: transactions.data,
  };
};     