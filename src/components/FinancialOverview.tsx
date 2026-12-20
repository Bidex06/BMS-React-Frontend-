interface Props {
  data: {
    totalRevenueYTD: number;
    cashFlow: number;
    pendingExpenses: number;
    forecastedProfit: number;
  };
}

export default function FinancialOverview({ data }: Props) {
  const formatCurrency = (v: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-sm text-gray-500">Total Revenue (YTD)</p>
        <p className="text-2xl font-bold text-green-600">{formatCurrency(data.totalRevenueYTD)}</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-sm text-gray-500">Current Cash Flow</p>
        <p className="text-2xl font-bold text-blue-600">{formatCurrency(data.cashFlow)}</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-sm text-gray-500">Pending Expenses</p>
        <p className="text-2xl font-bold text-red-600">{formatCurrency(data.pendingExpenses)}</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-sm text-gray-500">Forecasted Profit (Q3)</p>
        <p className="text-2xl font-bold text-purple-600">{formatCurrency(data.forecastedProfit)}</p>
      </div>
    </div>
  );
}