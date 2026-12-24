import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Operations() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get('/budget?year=2026&quarter=Q3')
      .then((res) => setBudgets(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error('Error fetching budgets:', err);
        setError('Failed to load operations data');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Operations Overview</h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading operations data...</p>
      ) : error ? (
        <p className="text-center text-red-600">{error}</p>
      ) : budgets.length === 0 ? (
        <p className="text-center text-gray-500">No budgets found. Create one in Budget Management.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {budgets.map((budget) => {
            const allocated = budget.allocatedAmount ?? 0;
            const used = budget.usedAmount ?? 0;
            const usedPercent = allocated > 0 ? (used / allocated) * 100 : 0;
            const remaining = allocated - used;

            return (
              <div key={budget.id} className="bg-white p-4 md:p-6 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">{budget.category}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Allocated</span>
                    <span className="font-medium">${allocated.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Used</span>
                    <span className="font-medium text-red-600">${used.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Remaining</span>
                    <span className={`font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ${remaining.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                    <div
                      className={`h-3 rounded-full ${usedPercent > 90 ? 'bg-red-500' : usedPercent > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${Math.min(usedPercent, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{Math.round(usedPercent)}% used</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}   