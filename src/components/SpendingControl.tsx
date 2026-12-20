export default function SpendingControl({ data }: { data: any[] }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Spending Control vs Plan (Q3)</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((item: any) => (
          <div key={item.category} className="border rounded-lg p-4">
            <p className="font-medium">{item.category}</p>
            <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
              <div className={`h-4 rounded-full ${item.used > 90 ? 'bg-red-500' : item.used > 75 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${Math.min(item.used, 100)}%` }} />
            </div>
            <p className="text-sm mt-1">{Math.round(item.used)}% Budget Used</p>
          </div>
        ))}
      </div>
    </div>
  );
}