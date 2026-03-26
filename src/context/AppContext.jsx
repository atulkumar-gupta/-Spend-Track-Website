// import React, { createContext, useContext, useState, useEffect } from 'react';

// const AppContext = createContext();

// export const useAppContext = () => useContext(AppContext);

// export const AppProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isSetupComplete, setIsSetupComplete] = useState(false);
//   const [categories, setCategories] = useState([]);
//   const [expenses, setExpenses] = useState([]);
//   const [toast, setToast] = useState(null);
//   const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
//   const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);

//   // Load from localStorage
//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//       setIsSetupComplete(localStorage.getItem('isSetupComplete') === 'true');
//       const savedCats = localStorage.getItem('categories');
//       if (savedCats) setCategories(JSON.parse(savedCats));
//       const savedExps = localStorage.getItem('expenses');
//       if (savedExps) setExpenses(JSON.parse(savedExps));
//     }
//   }, []);

//   // Save to localStorage
//   useEffect(() => {
//     if (user) localStorage.setItem('user', JSON.stringify(user));
//     localStorage.setItem('isSetupComplete', isSetupComplete);
//     localStorage.setItem('categories', JSON.stringify(categories));
//     localStorage.setItem('expenses', JSON.stringify(expenses));
//   }, [user, isSetupComplete, categories, expenses]);

//   const showToast = (message, type = 'success') => {
//     setToast({ message, type });
//     setTimeout(() => setToast(null), 3000);
//   };

//   const login = (email, password) => {
//     const mockUser = { id: Date.now(), name: 'You', email };
//     setUser(mockUser);
//     return true;
//   };

//   const signup = (name, email, password) => {
//     const mockUser = { id: Date.now(), name, email };
//     setUser(mockUser);
//     return true;
//   };

//   const logout = () => {
//     setUser(null);
//     setIsSetupComplete(false);
//     localStorage.clear();
//   };

//   const addCategory = (newCategory) => {
//     const category = { id: Date.now(), ...newCategory };
//     setCategories((prev) => [...prev, category]);
//     showToast('Category added successfully!');
//   };

//   const addExpense = (newExpense) => {
//     const expense = { id: Date.now(), ...newExpense };
//     setExpenses((prev) => [...prev, expense]);
//     showToast('Expense added!');
//   };

//   const deleteExpense = (id) => {
//     setExpenses((prev) => prev.filter((exp) => exp.id !== id));
//     showToast('Expense deleted', 'error');
//   };

//   const value = {
//     user,
//     isSetupComplete,
//     setIsSetupComplete,
//     categories,
//     expenses,
//     login,
//     signup,
//     logout,
//     addCategory,
//     addExpense,
//     deleteExpense,
//     showToast,
//     showAddExpenseModal,
//     setShowAddExpenseModal,
//     showAddCategoryModal,
//     setShowAddCategoryModal,
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };
import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [toast, setToast] = useState(null);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);

  // ✅ Default Categories
  const defaultCategories = [
    { id: "1", name: "Food & Dining", emoji: "🍔", color: "#f97316" },
    { id: "2", name: "Rent", emoji: "🏠", color: "#3b82f6" },
    { id: "3", name: "Transport", emoji: "🚗", color: "#10b981" },
    { id: "4", name: "Shopping", emoji: "🛍️", color: "#ec4899" },
    { id: "5", name: "Entertainment", emoji: "🎬", color: "#8b5cf6" },
  ];

  // ✅ Load from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCats = localStorage.getItem('categories');
    const savedExps = localStorage.getItem('expenses');
    const setupDone = localStorage.getItem('isSetupComplete') === 'true';

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setIsSetupComplete(setupDone);

    // ✅ Categories Fix
    if (savedCats) {
      const parsedCats = JSON.parse(savedCats);
      if (parsedCats.length > 0) {
        setCategories(parsedCats);
      } else {
        setCategories(defaultCategories);
      }
    } else {
      setCategories(defaultCategories);
    }

    // ✅ Expenses
    if (savedExps) {
      setExpenses(JSON.parse(savedExps));
    }
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('isSetupComplete', isSetupComplete);
    localStorage.setItem('categories', JSON.stringify(categories));
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [user, isSetupComplete, categories, expenses]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = (email, password) => {
    const mockUser = { id: String(Date.now()), name: 'You', email };
    setUser(mockUser);
    return true;
  };

  const signup = (name, email, password) => {
    const mockUser = { id: String(Date.now()), name, email };
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsSetupComplete(false);
    localStorage.clear();
  };

  // ✅ Add Category (string ID fix)
  const addCategory = (newCategory) => {
    const category = { id: String(Date.now()), ...newCategory };
    setCategories((prev) => [...prev, category]);
    showToast('Category added successfully!');
  };

  // ✅ Add Expense (string ID fix)
  const addExpense = (newExpense) => {
    const expense = { id: String(Date.now()), ...newExpense };
    setExpenses((prev) => [...prev, expense]);
    showToast('Expense added!');
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    showToast('Expense deleted', 'error');
  };

  const value = {
    user,
    isSetupComplete,
    setIsSetupComplete,
    categories,
    expenses,
    login,
    signup,
    logout,
    addCategory,
    addExpense,
    deleteExpense,
    showToast,
    toast,
    showAddExpenseModal,
    setShowAddExpenseModal,
    showAddCategoryModal,
    setShowAddCategoryModal,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};