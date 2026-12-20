import { useState } from 'react';
import axios from 'axios';

// ✅ Accept the callback prop
export default function BudgetForm({ onBudgetCreated }: { onBudgetCreated: () => void }) {
  const [year, setYear] = useState(2026);
  const [quarter, setQuarter] = useState('Q3');
  const [category, setCategory] = useState('Operations');
  const [allocatedAmount, setAllocatedAmount] = useState(0);
  const [usedAmount, setUsedAmount] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/budget', {
        year,
        quarter,
        category,
        allocatedAmount,
        usedAmount
      });
      alert('Budget created successfully!');
      onBudgetCreated(); // ✅ Tell parent to refresh the list
      // Reset form
      setAllocatedAmount(0);
      setUsedAmount(0);
    } catch (error) {
      console.error('Error creating budget:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Allocate Budget</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Quarter</label>
          <select
            value={quarter}
            onChange={(e) => setQuarter(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option>Q1</option>
            <option>Q2</option>
            <option>Q3</option>
            <option>Q4</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option>Operations</option>
            <option>R&D</option>
            <option>Marketing</option>
            <option>Logistics</option>
            <option>Admin</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Allocated Amount ($)</label>
          <input
            type="number"
            value={allocatedAmount}
            onChange={(e) => setAllocatedAmount(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Used Amount ($)</label>
          <input
            type="number"
            value={usedAmount}
            onChange={(e) => setUsedAmount(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
      >
        Allocate Budget
      </button>
    </form>
  );
}