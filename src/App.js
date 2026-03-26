import React, { useState } from 'react';
import { useAppContext } from './context/AppContext';
import AuthPage from './components/Auth/AuthPage';
import SetupPage from './components/Setup/SetupPage';
import Topbar from './components/Dashboard/Topbar';
import DashboardTab from './components/Dashboard/DashboardTab';
import ExpensesTab from './components/Dashboard/ExpensesTab';
import ProfileTab from './components/Dashboard/ProfileTab';
import QuickAdd from './components/Dashboard/QuickAdd';
import AddExpenseModal from './components/Modals/AddExpenseModal';
import AddCategoryModal from './components/Modals/AddCategoryModal';
import Toast from './components/common/Toast';

function App() {
  const { user, isSetupComplete } = useAppContext();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) {
    return <AuthPage />;
  }

  if (!isSetupComplete) {
    return <SetupPage />;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 overflow-auto p-6">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'expenses' && <ExpensesTab />}
        {activeTab === 'profile' && <ProfileTab />}
      </div>

      <QuickAdd />

      {/* Modals */}
      <AddExpenseModal />
      <AddCategoryModal />

      <Toast />
    </div>
  );
}

export default App;