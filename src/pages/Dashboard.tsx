import { useEffect, useState } from 'react';
import FinancialOverview from '../components/FinancialOverview';
import IncomeExpensesChart from '../components/IncomeExpensesChart';
import SpendingControl from '../components/SpendingControl';
import RecentTransactions from '../components/RecentTransactions';
import { getDashboardData } from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await getDashboardData(selectedCrop, selectedRegion); // ✅ Pass filters
      setData(result);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedCrop, selectedRegion]); // ✅ Re-fetch when filters change

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Financial Overview | Q3 2026</h1>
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

      <FinancialOverview data={data.overview} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <IncomeExpensesChart data={data.chartData} />
        </div>
        <div>
          <SpendingControl data={data.spending} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <RecentTransactions data={data.transactions} />
        </div>
        <div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-sm text-gray-600 mb-3">Spending Limit Forecast</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Income</span>
                <span className="font-medium text-green-600">${data.overview.totalRevenueYTD.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Expenses</span>
                <span className="font-medium text-red-600">${data.overview.pendingExpenses.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm border-t pt-2">
                <span className="font-medium">Net</span>
                <span className="font-bold text-green-700">${data.overview.cashFlow.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}