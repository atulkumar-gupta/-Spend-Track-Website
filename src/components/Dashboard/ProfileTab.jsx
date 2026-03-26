import React from 'react';
import { useAppContext } from '../../context/AppContext';

export default function ProfileTab() {
  const { user, logout } = useAppContext();

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-3xl p-8 text-center">
        <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center text-5xl mb-6">
          👤
        </div>
        <h3 className="text-2xl font-semibold">{user?.name}</h3>
        <p className="text-gray-500">{user?.email}</p>
        
        <button
          onClick={logout}
          className="mt-12 w-full py-4 bg-red-100 text-red-600 font-medium rounded-3xl"
        >
          Logout
        </button>
      </div>
    </div>
  );
}