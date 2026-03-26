import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { LogOut, User } from 'lucide-react';

export default function Topbar({ activeTab, setActiveTab }) {
  const { user, logout } = useAppContext();

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'expenses', label: 'Expenses' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <div className="bg-white border-b h-16 flex items-center px-8">
      <div className="flex items-center gap-2 font-bold text-2xl text-green-600">
        💰 SpendTrack
      </div>

      <div className="flex-1 flex justify-center gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2 font-medium rounded-3xl transition ${
              activeTab === tab.id
                ? 'bg-green-100 text-green-700'
                : 'hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-sm">{user?.name}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-red-500 hover:text-red-600"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}