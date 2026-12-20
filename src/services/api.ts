import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// ✅ Accept crop and region as parameters
export const getDashboardData = async (crop?: string, region?: string) => {
  // Build query parameters
  const params = new URLSearchParams();
  params.append('year', '2026');
  params.append('quarter', 'Q3');
  if (crop && crop !== 'All') params.append('crop', crop);
  if (region && region !== 'All') params.append('region', region);

  const queryString = params.toString();

  const [overview, chart, spending, transactions] = await Promise.all([
    api.get(`/dashboard/overview?${queryString}`),
    api.get(`/dashboard/income-expenses?${queryString}`),
    api.get(`/dashboard/spending-control?year=2026&quarter=Q3`), // No filters needed
    api.get(`/dashboard/recent-transactions?${queryString}`),
  ]);

  return {
    overview: overview.data,
    chartData: chart.data,
    spending: spending.data,
    transactions: transactions.data,
  };
};