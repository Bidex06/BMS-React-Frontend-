import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/sidebar';
import Dashboard from './pages/Dashboard';
import Financials from './pages/Financials';
import Crops from './pages/Crops';
import Operations from './pages/Operations';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import BudgetManagement from './pages/BudgetManagement';  // ✅ IMPORT THE NEW PAGE

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 ml-64 p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/financials" element={<Financials />} />
            <Route path="/crops" element={<Crops />} />
            <Route path="/operations" element={<Operations />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/budget" element={<BudgetManagement />} />  {/* ✅ NEW ROUTE */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;