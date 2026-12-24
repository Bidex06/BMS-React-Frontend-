import { useEffect, useState, useCallback } from 'react';
import FinancialOverview from '../components/FinancialOverview';
import IncomeExpensesChart from '../components/IncomeExpensesChart';
import SpendingControl from '../components/SpendingControl';
import RecentTransactions from '../components/RecentTransactions';
import { getDashboardData } from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getDashboardData(selectedCrop, selectedRegion);
      if (!result || !result.overview) {
        throw new Error('Invalid dashboard response from server');
      }
      setData(result);
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setError(
        err?.response?.data?.message ||
        err?.message ||
        'Unable to load dashboard data. Please try again.'
      );
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [selectedCrop, selectedRegion]);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
  }

  if (error || !data || !data.overview) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600 font-medium mb-4">
          {error || 'No dashboard data available.'}
        </p>
        <button
          onClick={fetchData}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Retry
        </button>
      </div>
    );
  }

  const overview = data.overview;
  const chartData = data.chartData ?? [];
  const spending = data.spending ?? [];
  const transactions = data.transactions ?? [];

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          Financial Overview | Q3 2026
        </h1>
        <div className="flex gap-3">
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="px-3 py-1.5 border rounded-lg text-sm bg-white"
          >
            <option>All</option>
            <option>Corn</option>
            <option>Soy</option>
            <option>Wheat</option>
          </select>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-1.5 border rounded-lg text-sm bg-white"
          >
            <option>All</option>
            <option>North</option>
            <option>South</option>
            <option>East</option>
            <option>West</option>
          </select>
        </div>
      </div>

      <FinancialOverview data={overview} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 min-w-0">
          <IncomeExpensesChart data={chartData} />
        </div>
        <div className="min-w-0">
          <SpendingControl data={spending} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 min-w-0">
          <RecentTransactions data={transactions} />
        </div>
        <div className="min-w-0">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-sm text-gray-600 mb-3">
              Spending Limit Forecast
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Income</span>
                <span className="font-medium text-green-600">
                  ${(overview.totalRevenueYTD ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Expenses</span>
                <span className="font-medium text-red-600">
                  ${(overview.pendingExpenses ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm border-t pt-2">
                <span className="font-medium">Net</span>
                <span className="font-bold text-green-700">
                  ${(overview.cashFlow ?? 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}   