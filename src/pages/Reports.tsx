import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Reports() {
  const [overview, setOverview] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, transactionsRes] = await Promise.all([
          api.get('/dashboard/overview?year=2026&quarter=Q3'),
          api.get('/dashboard/recent-transactions?limit=10&year=2026&quarter=Q3'),
        ]);
        setOverview(overviewRes.data);
        setTransactions(Array.isArray(transactionsRes.data) ? transactionsRes.data : []);
      } catch (err: any) {
        console.error('Error fetching reports:', err);
        setError(err?.response?.data?.message || 'Failed to load reports');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading reports...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-xl font-bold text-green-600">${(overview.totalRevenueYTD ?? 0).toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Cash Flow</p>
            <p className="text-xl font-bold text-blue-600">${(overview.cashFlow ?? 0).toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Pending Expenses</p>
            <p className="text-xl font-bold text-red-600">${(overview.pendingExpenses ?? 0).toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Forecasted Profit</p>
            <p className="text-xl font-bold text-purple-600">${(overview.forecastedProfit ?? 0).toLocaleString()}</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <h2 className="text-lg font-semibold px-4 md:px-6 py-4 border-b">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 md:px-6 py-3 text-left text-sm font-medium text-gray-600">Description</th>
                <th className="px-4 md:px-6 py-3 text-left text-sm font-medium text-gray-600">Amount</th>
                <th className="px-4 md:px-6 py-3 text-left text-sm font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.length === 0 ? (
                <tr><td colSpan={3} className="px-4 md:px-6 py-6 text-center text-gray-500">No transactions found.</td></tr>
              ) : (
                transactions.map((tx, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 md:px-6 py-3 text-sm">{tx.description}</td>
                    <td className="px-4 md:px-6 py-3 text-sm">${(tx.amount ?? 0).toLocaleString()}</td>
                    <td className="px-4 md:px-6 py-3 text-sm">{tx.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}  