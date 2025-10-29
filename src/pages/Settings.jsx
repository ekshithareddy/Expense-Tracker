import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Tag, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useExpense } from '../context/ExpenseContext';
import { currencySymbols } from '../utils/currency';

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const { categories, addCategory } = useExpense();
  
  const [name, setName] = useState(user?.name || '');
  const [currency, setCurrency] = useState(user?.currency || 'INR');
  
  const [newCategory, setNewCategory] = useState({
    name: '',
    icon: '📦',
    color: '#6b7280',
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    updateProfile({ name, currency });
    alert('Profile updated successfully!');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.name.trim()) {
      addCategory(newCategory);
      setNewCategory({ name: '', icon: '📦', color: '#6b7280' });
    } else {
      alert('Please enter a category name.');
    }
  };

  const iconOptions = ['🍔', '🚗', '💡', '🛍️', '🎬', '⚕️', '📚', '🏠', '✈️', '🎮', '💪', '🎨'];
  const colorOptions = [
    '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6',
    '#ec4899', '#06b6d4', '#14b8a6', '#f97316', '#6366f1',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center space-x-2 mb-6">
          <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Profile Settings
          </h2>
        </div>

        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={user?.email}
                className="input-field bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="input-field"
              >
                {Object.keys(currencySymbols).map((code) => (
                  <option key={code} value={code}>
                    {code} - {currencySymbols[code]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Save Changes
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center space-x-2 mb-6">
          <Tag className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Manage Categories
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {category.name}
                  </span>
                </div>
              </div>
              <div
                className="h-1 rounded-full mt-2"
                style={{ backgroundColor: category.color }}
              />
            </div>
          ))}
        </div>

        <form onSubmit={handleAddCategory} className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Add Custom Category
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Category Name</label>
              <input
                type="text"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                className="input-field"
                placeholder="e.g., Pets, Hobbies"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Icon</label>
              <div className="grid grid-cols-6 md:grid-cols-12 gap-2">
                {iconOptions.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setNewCategory({ ...newCategory, icon })}
                    className={`p-2 text-2xl rounded-lg border-2 transition-all ${
                      newCategory.icon === icon
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Color</label>
              <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setNewCategory({ ...newCategory, color })}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      newCategory.color === color
                        ? 'border-gray-900 dark:border-white scale-110'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Category</span>
            </button>
          </div>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 border-primary-200 dark:border-primary-800"
      >
        <h2 className="text-xl font-semibold text-primary-900 dark:text-primary-100 mb-2">
          💡 Pro Tips
        </h2>
        <ul className="space-y-2 text-sm text-primary-800 dark:text-primary-200">
          <li>• Set up recurring expenses to avoid manual entry every month</li>
          <li>• Use tags to organize expenses for easy filtering and reporting</li>
          <li>• Review your analytics weekly to spot spending trends early</li>
          <li>• Keep your budget realistic and adjust it based on your actual spending</li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Settings;
