import React from 'react';
import LoginSignup from './LoginSignup';

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-teal-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-8 pt-10 pb-8">
          <div className="flex justify-center mb-6">
            <div className="text-5xl">💰</div>
          </div>
          <h1 className="text-4xl font-bold text-center text-gray-900 mb-2">SpendTrack</h1>
          <p className="text-center text-gray-600 mb-8">Track every rupee, grow your wealth</p>
          <LoginSignup />
        </div>
      </div>
    </div>
  );
}