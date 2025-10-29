import React, { createContext, useContext, useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

const ExpenseContext = createContext(null);

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};

const PREDEFINED_CATEGORIES = [
  { id: '1', name: 'Food & Dining', icon: '🍔', color: '#ef4444' },
  { id: '2', name: 'Transportation', icon: '🚗', color: '#3b82f6' },
  { id: '3', name: 'Bills & Utilities', icon: '💡', color: '#f59e0b' },
  { id: '4', name: 'Shopping', icon: '🛍️', color: '#ec4899' },
  { id: '5', name: 'Entertainment', icon: '🎬', color: '#8b5cf6' },
  { id: '6', name: 'Healthcare', icon: '⚕️', color: '#10b981' },
  { id: '7', name: 'Education', icon: '📚', color: '#06b6d4' },
  { id: '8', name: 'Other', icon: '📦', color: '#6b7280' },
];

const generateMockExpenses = () => {
  const expenses = [];
  for (let i = 0; i < 30; i++) {
    const category = faker.helpers.arrayElement(PREDEFINED_CATEGORIES);
    expenses.push({
      id: faker.string.uuid(),
      amount: parseFloat(faker.finance.amount({ min: 100, max: 10000, dec: 2 })),
      category: category.name,
      categoryId: category.id,
      date: faker.date.recent({ days: 60 }),
      description: faker.commerce.productName(),
      paymentMethod: faker.helpers.arrayElement(['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Bank Transfer']),
      tags: faker.helpers.arrayElements(['Work', 'Personal', 'Reimbursable'], { min: 0, max: 2 }),
      isRecurring: faker.datatype.boolean({ probability: 0.2 }),
      recurringFrequency: faker.helpers.arrayElement(['daily', 'weekly', 'monthly']),
    });
  }
  return expenses;
};

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState(PREDEFINED_CATEGORIES);
  const [monthlyBudget, setMonthlyBudget] = useState(50000);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    const storedExpenses = localStorage.getItem('expenses');
    const storedCategories = localStorage.getItem('categories');
    const storedBudget = localStorage.getItem('monthlyBudget');

    if (storedExpenses) {
      const parsedExpenses = JSON.parse(storedExpenses).map(exp => ({
        ...exp,
        amount: parseFloat(exp.amount) || 0,
      }));
      setExpenses(parsedExpenses);
    } else {
      const mockExpenses = generateMockExpenses();
      setExpenses(mockExpenses);
      localStorage.setItem('expenses', JSON.stringify(mockExpenses));
    }

    if (storedCategories) {
      setCategories(JSON.parse(storedCategories));
    }

    if (storedBudget) {
      setMonthlyBudget(parseFloat(storedBudget));
    }
  }, []);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: faker.string.uuid(),
      date: new Date(expense.date),
      amount: parseFloat(expense.amount) || 0,
    };
    const updatedExpenses = [...expenses, newExpense];
    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
  };

  const updateExpense = (id, updates) => {
    const processedUpdates = { ...updates };
    if (typeof processedUpdates.amount === 'string') {
      processedUpdates.amount = parseFloat(processedUpdates.amount) || 0;
    }
    const updatedExpenses = expenses.map((exp) =>
      exp.id === id ? { ...exp, ...processedUpdates } : exp
    );
    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
  };

  const deleteExpense = (id) => {
    const updatedExpenses = expenses.filter((exp) => exp.id !== id);
    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
  };

  const addCategory = (category) => {
    const trimmedName = category.name.trim();
    const isDuplicate = categories.some(
      (cat) => cat.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`Category "${trimmedName}" already exists.`);
      return;
    }

    const newCategory = {
      ...category,
      name: trimmedName,
      id: faker.string.uuid(),
    };
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    localStorage.setItem('categories', JSON.stringify(updatedCategories));
    alert(`Category "${newCategory.name}" added successfully!`);
  };

  const updateBudget = (budget) => {
    const newBudget = parseFloat(budget) || 0;
    setMonthlyBudget(newBudget);
    localStorage.setItem('monthlyBudget', newBudget.toString());
  };

  const getMonthlyExpenses = (month = selectedMonth) => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    
    return expenses.filter((expense) => {
      const expenseDate = expense.date instanceof Date ? expense.date : parseISO(expense.date);
      return isWithinInterval(expenseDate, { start, end });
    });
  };

  const getMonthlyTotal = (month = selectedMonth) => {
    return getMonthlyExpenses(month).reduce((sum, exp) => sum + exp.amount, 0);
  };

  const getCategoryBreakdown = (month = selectedMonth) => {
    const monthlyExpenses = getMonthlyExpenses(month);
    const breakdown = {};
    
    monthlyExpenses.forEach((expense) => {
      if (breakdown[expense.category]) {
        breakdown[expense.category] += expense.amount;
      } else {
        breakdown[expense.category] = expense.amount;
      }
    });

    return Object.entries(breakdown).map(([name, amount]) => {
      const category = categories.find((cat) => cat.name === name);
      return {
        name,
        amount,
        color: category?.color || '#6b7280',
        icon: category?.icon || '📦',
      };
    });
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        categories,
        monthlyBudget,
        selectedMonth,
        setSelectedMonth,
        addExpense,
        updateExpense,
        deleteExpense,
        addCategory,
        updateBudget,
        getMonthlyExpenses,
        getMonthlyTotal,
        getCategoryBreakdown,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
