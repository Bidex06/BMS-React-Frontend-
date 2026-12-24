export default function SpendingControl({ data }: { data: any[] }) {
  return (
    <div className="bg-white p-4 md:p-6 rounded-xl shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">Spending Control vs Plan (Q3)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {data.map((item: any) => {
          const used = item.used ?? 0;
          return (
            <div key={item.category} className="border rounded-lg p-4">
              <p className="font-medium">{item.category}</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                <div
                  className={`h-4 rounded-full ${used > 90 ? 'bg-red-500' : used > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
                  style={{ width: `${Math.min(used, 100)}%` }}
                />
              </div>
              <p className="text-sm mt-1">{Math.round(used)}% Budget Used</p>
            </div>
          );
        })}
      </div>
    </div>
  );
} 