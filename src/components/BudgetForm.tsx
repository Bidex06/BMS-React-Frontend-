import { useState } from 'react';
import { api } from '../services/api';

export default function BudgetForm({
  onBudgetCreated,
}: {
  onBudgetCreated: (year: number, quarter: string) => void;
}) {
  const [year, setYear] = useState(2026);
  const [quarter, setQuarter] = useState('Q3');
  const [category, setCategory] = useState('Operations');
  const [allocatedAmount, setAllocatedAmount] = useState(0);
  const [usedAmount, setUsedAmount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (allocatedAmount <= 0) {
      setMessage({ type: 'err', text: 'Allocated amount must be greater than 0.' });
      return;
    }
    if (usedAmount < 0) {
      setMessage({ type: 'err', text: 'Used amount cannot be negative.' });
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/budget', {
        year,
        quarter,
        category,
        allocatedAmount,
        usedAmount,
      });
      setMessage({ type: 'ok', text: 'Budget created successfully!' });
      onBudgetCreated(year, quarter);
      setAllocatedAmount(0);
      setUsedAmount(0);
    } catch (err: any) {
      console.error('Error creating budget:', err);
      setMessage({
        type: 'err',
        text: err?.response?.data?.message || 'Failed to create budget.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 md:p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Allocate Budget</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1">Used Amount ($)</label>
          <input
            type="number"
            value={usedAmount}
            onChange={(e) => setUsedAmount(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>
      </div>

      {message && (
        <p className={`mt-4 text-sm ${message.type === 'ok' ? 'text-green-600' : 'text-red-600'}`}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-60"
      >
        {submitting ? 'Saving...' : 'Allocate Budget'}
      </button>
    </form>
  );
} 