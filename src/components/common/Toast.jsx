import React from 'react';
import { useAppContext } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useAppContext();

  if (!toast) return null;

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-3xl shadow-2xl text-white flex items-center gap-3 transition-all ${
      toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`}>
      <span>{toast.message}</span>
    </div>
  );
}