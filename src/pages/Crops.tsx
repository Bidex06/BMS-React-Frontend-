import { useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';

export default function Crops() {
  const [crops, setCrops] = useState<any[]>([]);
  const [newCrop, setNewCrop] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCrops = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/crops');
      setCrops(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      console.error('Error fetching crops:', err);
      setError(err?.response?.data?.message || 'Failed to load crops');
    } finally {
      setLoading(false);
    }
  }, []);

  const addCrop = async () => {
    if (!newCrop.trim()) return;
    try {
      await api.post('/crops', { name: newCrop.trim() });
      setNewCrop('');
      fetchCrops();
    } catch (err: any) {
      console.error('Error adding crop:', err);
      alert(err?.response?.data?.message || 'Failed to add crop');
    }
  };

  useEffect(() => { fetchCrops(); }, [fetchCrops]);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Crops Management</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={newCrop}
          onChange={(e) => setNewCrop(e.target.value)}
          placeholder="Enter crop name..."
          className="flex-1 border rounded-lg px-4 py-2"
        />
        <button
          onClick={addCrop}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Add Crop
        </button>
      </div>

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr><td colSpan={2} className="px-4 py-6 text-center text-gray-500">Loading crops...</td></tr>
              ) : crops.length === 0 ? (
                <tr><td colSpan={2} className="px-4 py-6 text-center text-gray-500">No crops found. Add one above.</td></tr>
              ) : (
                crops.map((crop) => (
                  <tr key={crop.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{crop.name}</td>
                    <td className="px-4 py-3 text-sm">
                      {crop.createdAt ? new Date(crop.createdAt).toLocaleDateString() : '—'}
                    </td>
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