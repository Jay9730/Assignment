import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const initialTransactions = [
  { id: 1, date: '2024-03-28', description: 'Grocery Shopping', amount: 85.50, category: 'Food', type: 'expense' },
  { id: 2, date: '2024-03-29', description: 'Salary Deposit', amount: 4500.00, category: 'Income', type: 'income' },
  { id: 3, date: '2024-03-30', description: 'Monthly Rent', amount: 1200.00, category: 'Housing', type: 'expense' },
  { id: 4, date: '2024-03-31', description: 'Utility Bills', amount: 150.75, category: 'Utilities', type: 'expense' },
  { id: 5, date: '2024-04-01', description: 'Freelance Project', amount: 800.00, category: 'Income', type: 'income' },
  { id: 6, date: '2024-04-01', description: 'Coffee Shop', amount: 12.50, category: 'Dining', type: 'expense' },
  { id: 7, date: '2024-04-02', description: 'Internet Subscription', amount: 60.00, category: 'Entertainment', type: 'expense' },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [userRole, setUserRole] = useState(() => {
    const saved = localStorage.getItem('finance_user_role');
    return saved || 'Admin'; // Default to Admin for demonstration
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_user_role', userRole);
  }, [userRole]);

  // Actions
  const addTransaction = (transaction) => {
    if (userRole !== 'Admin') return;
    setTransactions(prev => [{ ...transaction, id: Date.now() }, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    if (userRole !== 'Admin') return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTransaction = (id) => {
    if (userRole !== 'Admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const toggleRole = () => {
    setUserRole(prev => prev === 'Admin' ? 'Viewer' : 'Admin');
  };

  // Stats
  const stats = {
    totalBalance: transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0),
    totalIncome: transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0),
    totalExpenses: transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0),
  };

  // Insights logic
  const highestSpendingCategory = () => {
    const map = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    let max = 0;
    let category = 'None';
    for (const key in map) {
      if (map[key] > max) {
        max = map[key];
        category = key;
      }
    }
    return { category, amount: max };
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      userRole,
      stats,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      toggleRole,
      highestSpendingCategory,
      isLoading
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
