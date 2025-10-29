import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { format } from 'date-fns';

const Budget = () => {
  const { monthlyBudget, updateBudget, getMonthlyTotal, selectedMonth } = useExpense();
  const { user } = useAuth();
  const [newBudget, setNewBudget] = useState(monthlyBudget);

  const currentTotal = getMonthlyTotal();
  const budgetPercentage = (currentTotal / monthlyBudget) * 100;
  const remaining = monthlyBudget - currentTotal;
  const dailyAverage = currentTotal / new Date().getDate();
  const projectedMonthly = dailyAverage * 30;

  const handleUpdateBudget = (e) => {
    e.preventDefault();
    if (newBudget > 0) {
      updateBudget(parseFloat(newBudget));
    }
  };

  const getBudgetStatus = () => {
    if (budgetPercentage >= 100) return { color: 'red', status: 'Over Budget', icon: AlertTriangle };
    if (budgetPercentage >= 90) return { color: 'yellow', status: 'Warning', icon: AlertTriangle };
    if (budgetPercentage >= 75) return { color: 'orange', status: 'Caution', icon: TrendingUp };
    return { color: 'green', status: 'On Track', icon: CheckCircle };
  };

  const status = getBudgetStatus();
  const StatusIcon = status.icon;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Budget Management</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {format(selectedMonth, 'MMMM yyyy')} Budget Overview
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Budget Status</h2>
            <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full bg-${status.color}-100 dark:bg-${status.color}-900/30`}>
              <StatusIcon className={`w-4 h-4 text-${status.color}-600 dark:text-${status.color}-400`} />
              <span className={`text-sm font-medium text-${status.color}-700 dark:text-${status.color}-400`}>
                {status.status}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(currentTotal, user?.currency)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Budget</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(monthlyBudget, user?.currency)}
                  </p>
                </div>
              </div>

              <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    budgetPercentage >= 100
                      ? 'bg-red-500'
                      : budgetPercentage >= 90
                      ? 'bg-yellow-500'
                      : budgetPercentage >= 75
                      ? 'bg-orange-500'
                      : 'bg-green-500'
                  }`}
                />
              </div>

              <div className="flex justify-between mt-2 text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  {budgetPercentage.toFixed(1)}% used
                </span>
                <span className={remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                  {remaining >= 0 ? `${formatCurrency(remaining, user?.currency)} remaining` : `${formatCurrency(Math.abs(remaining), user?.currency)} over`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">Daily Average</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                  {formatCurrency(dailyAverage, user?.currency)}
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">Projected Total</p>
                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                  {formatCurrency(projectedMonthly, user?.currency)}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Wallet className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Update Budget
            </h2>
          </div>

          <form onSubmit={handleUpdateBudget} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Monthly Budget</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                  {getCurrencySymbol(user?.currency)}
                </span>
                <input
                  type="number"
                  step="0.01"
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  className="input-field pl-8"
                  placeholder="50000.00"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Update Budget
            </button>
          </form>

          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h3 className="font-medium text-yellow-800 dark:text-yellow-300 mb-2">
              Budget Tips
            </h3>
            <ul className="text-sm text-yellow-700 dark:text-yellow-400 space-y-1">
              <li>• Set realistic monthly limits</li>
              <li>• Review spending weekly</li>
              <li>• Adjust categories as needed</li>
              <li>• Save for emergencies</li>
            </ul>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Budget Recommendations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="font-medium text-green-800 dark:text-green-300 mb-2">50/30/20 Rule</h3>
            <p className="text-sm text-green-700 dark:text-green-400">
              50% needs, 30% wants, 20% savings. A balanced approach to budgeting.
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">Emergency Fund</h3>
            <p className="text-sm text-blue-700 dark:text-blue-400">
              Aim for 3-6 months of expenses as a safety net for unexpected costs.
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <h3 className="font-medium text-purple-800 dark:text-purple-300 mb-2">Track & Adjust</h3>
            <p className="text-sm text-purple-700 dark:text-purple-400">
              Review your budget monthly and adjust based on your changing needs.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Budget;
