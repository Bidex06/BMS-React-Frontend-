import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Reports() {
  const [overview, setOverview] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, transactionsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/dashboard/overview?year=2026&quarter=Q3'),
          axios.get('http://localhost:5000/api/dashboard/recent-transactions?limit=10'),
        ]);
        setOverview(overviewRes.data);
        setTransactions(transactionsRes.data);
      } catch (error) {
        console.error('Error fetching reports:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading reports...</div>;

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-xl font-bold text-green-600">${overview.totalRevenueYTD.toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Cash Flow</p>
            <p className="text-xl font-bold text-blue-600">${overview.cashFlow.toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Pending Expenses</p>
            <p className="text-xl font-bold text-red-600">${overview.pendingExpenses.toLocaleString()}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Forecasted Profit</p>
            <p className="text-xl font-bold text-purple-600">${overview.forecastedProfit.toLocaleString()}</p>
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
              {transactions.map((tx, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 md:px-6 py-3 text-sm">{tx.description}</td>
                  <td className="px-4 md:px-6 py-3 text-sm">${tx.amount.toLocaleString()}</td>
                  <td className="px-4 md:px-6 py-3 text-sm">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}