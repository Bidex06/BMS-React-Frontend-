export default function RecentTransactions({ data }: { data: any[] }) {
  const formatCurrency = (v: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
      <ul className="divide-y">
        {data.map((item, i) => (
          <li key={i} className="py-3 flex justify-between">
            <span className="font-medium">{item.description}</span>
            <div className="text-right">
              <span className="text-gray-600 mr-4">{item.date}</span>
              <span className="font-semibold">{formatCurrency(item.amount)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}