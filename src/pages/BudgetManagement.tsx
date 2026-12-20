import { useEffect, useState } from 'react';
import axios from 'axios';
import BudgetForm from '../components/BudgetForm';

export default function BudgetManagement() {
  const [budgets, setBudgets] = useState([]);
  const [refresh, setRefresh] = useState(false); // ✅ NEW: trigger for refresh

  const fetchBudgets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/budget?year=2026&quarter=Q3');
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, [refresh]); // ✅ Re-fetch when refresh changes

  // ✅ This function will be passed to BudgetForm to trigger refresh
  const onBudgetCreated = () => {
    setRefresh(!refresh); // Toggle to trigger useEffect
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Budget Management</h1>
      <BudgetForm onBudgetCreated={onBudgetCreated} /> {/* ✅ Pass callback */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Existing Budgets</h2>
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-left">Allocated</th>
              <th className="px-4 py-2 text-left">Used</th>
              <th className="px-4 py-2 text-left">Remaining</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((budget: any) => (
              <tr key={budget.id} className="border-t">
                <td className="px-4 py-2">{budget.category}</td>
                <td className="px-4 py-2">${budget.allocatedAmount.toLocaleString()}</td>
                <td className="px-4 py-2">${budget.usedAmount.toLocaleString()}</td>
                <td className="px-4 py-2">
                  ${(budget.allocatedAmount - budget.usedAmount).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}