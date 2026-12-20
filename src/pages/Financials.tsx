import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Financials() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/dashboard/income-expenses?year=2026');
        setTransactions(res.data);
        
        let income = 0, expenses = 0;
        res.data.forEach((item: any) => {
          income += item.income;
          expenses += item.expenses;
        });
        setTotalIncome(income);
        setTotalExpenses(expenses);
      } catch (error) {
        console.error('Error fetching financial data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Financial Reports</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
        <div className="bg-white p-4 md:p-6 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Income (YTD)</p>
          <p className="text-xl md:text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</p>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Expenses (YTD)</p>
          <p className="text-xl md:text-2xl font-bold text-red-600">${totalExpenses.toLocaleString()}</p>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl shadow sm:col-span-2 lg:col-span-1">
          <p className="text-sm text-gray-500">Net Profit</p>
          <p className={`text-xl md:text-2xl font-bold ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${(totalIncome - totalExpenses).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Month</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Income</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Expenses</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">{item.month}</td>
                  <td className="px-4 py-3 text-sm text-green-600">${item.income.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-red-600">${item.expenses.toLocaleString()}</td>
                  <td className={`px-4 py-3 text-sm font-medium ${item.income - item.expenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${(item.income - item.expenses).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}