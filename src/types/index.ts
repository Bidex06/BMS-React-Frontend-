export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  cropId?: string;
  regionId?: string;
}

export interface Budget {
  id: string;
  year: number;
  quarter: string;
  category: string;
  allocatedAmount: number;
  usedAmount: number;
}

export interface Forecast {
  id: string;
  year: number;
  quarter: string;
  projectedIncome: number;
  projectedExpenses: number;
  projectedProfit: number;
}

export interface DashboardOverview {
  year: number;
  quarter: string;
  totalRevenueYTD: number;
  cashFlow: number;
  pendingExpenses: number;
  forecastedProfit: number;
}