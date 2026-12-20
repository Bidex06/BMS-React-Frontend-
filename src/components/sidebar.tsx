import { NavLink } from 'react-router-dom';
import { Home, DollarSign, Leaf, Truck, FileText, Settings, Wallet} from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: DollarSign, label: 'Financials', path: '/financials' },
    { icon: Leaf, label: 'Crops', path: '/crops' },
    { icon: Truck, label: 'Operations', path: '/operations' },
    { icon: FileText, label: 'Reports', path: '/reports' },
     { icon: Wallet, label: 'Budget', path: '/budget' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const dataSources = ['Sensor', 'Accounting', 'Market', 'Integration', 'Software', 'Feeds'];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-green-700">PacificAgro</h1>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                isActive ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-50'
              }`
            }
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Data sources</p>
        <div className="flex flex-wrap gap-2">
          {dataSources.map((source) => (
            <span
              key={source}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-md cursor-pointer hover:bg-gray-200"
              onClick={() => console.log(`Filter by: ${source}`)}
            >
              {source}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}