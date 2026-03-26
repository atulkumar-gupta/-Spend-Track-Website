import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Plus } from 'lucide-react';

const defaultCategories = [
  { name: 'Food & Dining', color: '#ef4444' },
  { name: 'Transport', color: '#3b82f6' },
  { name: 'Rent', color: '#10b981' },
  { name: 'Shopping', color: '#8b5cf6' },
  { name: 'Entertainment', color: '#f59e0b' },
];

export default function SetupPage() {
  const { setIsSetupComplete, addCategory, categories } = useAppContext();

  const handleSetup = () => {
    // Add default categories if none exist
    if (categories.length === 0) {
      defaultCategories.forEach((cat) => addCategory(cat));
    }
    setIsSetupComplete(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-4xl font-bold text-center mb-3">Welcome to SpendTrack!</h1>
        <p className="text-center text-gray-600 mb-10">Let's get your expense tracker ready in 10 seconds.</p>

        <div className="space-y-6">
          <div>
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <Plus className="w-5 h-5" /> Default categories
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {defaultCategories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-3 bg-gray-100 rounded-2xl p-4">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="font-medium">{cat.name}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSetup}
            className="w-full bg-green-600 text-white font-semibold py-5 rounded-3xl text-xl hover:bg-green-700 transition"
          >
            Complete Setup &amp; Start Tracking
          </button>
        </div>
      </div>
    </div>
  );
}