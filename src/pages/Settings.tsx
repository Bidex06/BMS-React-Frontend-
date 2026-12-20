import { useState } from 'react';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white rounded-xl shadow max-w-2xl">
        <div className="p-4 md:p-6 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="font-medium">Notifications</h3>
            <p className="text-sm text-gray-500">Receive email notifications for budget updates</p>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              notifications ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
            }`}
          >
            {notifications ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="p-4 md:p-6 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="font-medium">Dark Mode</h3>
            <p className="text-sm text-gray-500">Switch between light and dark themes</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              darkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600'
            }`}
          >
            {darkMode ? 'On' : 'Off'}
          </button>
        </div>

        <div className="p-4 md:p-6">
          <h3 className="font-medium mb-2">About</h3>
          <p className="text-sm text-gray-500">Pacific Agro Budget Management System v1.0</p>
          <p className="text-sm text-gray-500 mt-1">Built with React, .NET Core, and PostgreSQL</p>
        </div>
      </div>
    </div>
  );
}