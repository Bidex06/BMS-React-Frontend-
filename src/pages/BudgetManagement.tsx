import { useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import BudgetForm from '../components/BudgetForm';

export default function BudgetManagement() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterYear, setFilterYear] = useState(2026);
  const [filterQuarter, setFilterQuarter] = useState('Q3');

  const fetchBudgets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/budget?year=${filterYear}&quarter=${filterQuarter}`);
      setBudgets(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching budgets:', err);
      setBudgets([]);
    } finally {
      setLoading(false);
    }
  }, [filterYear, filterQuarter]);

  useEffect(() => { fetchBudgets(); }, [fetchBudgets]);

  const handleBudgetCreated = (year: number, quarter: string) => {
    if (year !== filterYear || quarter !== filterQuarter) {
      setFilterYear(year);
      setFilterQuarter(quarter);
    } else {
      fetchBudgets();
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Budget Management</h1>

      <BudgetForm onBudgetCreated={handleBudgetCreated} />

      <div className="mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="text-xl font-semibold">Existing Budgets</h2>
          <div className="flex gap-2">
            <input
              type="number"
              value={filterYear}
              onChange={(e) => setFilterYear(Number(e.target.value))}
              className="border rounded-lg px-3 py-1.5 text-sm w-24"
            />
            <select
              value={filterQuarter}
              onChange={(e) => setFilterQuarter(e.target.value)}
              className="border rounded-lg px-3 py-1.5 text-sm"
            >
              <option>Q1</option>
              <option>Q2</option>
              <option>Q3</option>
              <option>Q4</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Allocated</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Used</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Remaining</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr><td colSpan={4} className="px-4 py-6 text-center text-gray-500">Loading budgets...</td></tr>
                ) : budgets.length === 0 ? (
                  <tr><td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                    No budgets for {filterQuarter} {filterYear}. Create one above.
                  </td></tr>
                ) : (
                  budgets.map((budget: any) => (
                    <tr key={budget.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{budget.category}</td>
                      <td className="px-4 py-3 text-sm">${(budget.allocatedAmount ?? 0).toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm">${(budget.usedAmount ?? 0).toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm">
                        ${((budget.allocatedAmount ?? 0) - (budget.usedAmount ?? 0)).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
} 