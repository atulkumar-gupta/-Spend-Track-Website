import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Plus } from 'lucide-react';

export default function QuickAdd() {
  const { setShowAddExpenseModal } = useAppContext();

  return (
    <button
      onClick={() => setShowAddExpenseModal(true)}
      className="fixed bottom-8 right-8 w-16 h-16 bg-green-600 hover:bg-green-700 rounded-3xl flex items-center justify-center shadow-2xl text-white transition"
    >
      <Plus className="w-8 h-8" />
    </button>
  );
}