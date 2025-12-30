import React, { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import { fetchExpenses, addExpense, updateExpense, deleteExpense } from '../store/slices/expenseSlice';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import TransactionForm from '../components/forms/TransactionForm';
import MonthlyChart from '../components/charts/MonthlyChart';
import { formatCurrency, formatDate, groupByMonth } from '../utils/helpers';
import { Trash2, Edit2, Plus } from 'lucide-react';
import type { Transaction } from '../types';
import { MONTHS } from '../utils/constants';

const Expense: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: expenses, loading, isLoaded } = useAppSelector((state) => state.expenses);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Transaction | null>(null);

  useEffect(() => {
    if (user?.uid && !isLoaded) {
      dispatch(fetchExpenses(user.uid));
    }
  }, [dispatch, user?.uid, isLoaded]);

  const handleSubmit = (data: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => {
    if (user) {
      if (editingExpense) {
        dispatch(updateExpense({ id: editingExpense.id!, data }));
        setEditingExpense(null);
      } else {
        dispatch(addExpense({ ...data, userId: user.uid }));
      }
      setShowForm(false);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      dispatch(deleteExpense(id));
    }
  };

  const handleEdit = (expense: Transaction) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  // Prepare chart data
  const expensesByMonth = groupByMonth(expenses);
  const chartData = Object.keys(expensesByMonth)
    .sort()
    .slice(-6)
    .map(monthKey => {
      const [, month] = monthKey.split('-');
      return {
        name: MONTHS[parseInt(month) - 1],
        value: expensesByMonth[monthKey],
      };
    });

  return (
    <div className="pb-20 px-4 pt-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Expenses</h1>
          <p className="text-gray-600 text-sm mt-1">Track your farm expenses</p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setEditingExpense(null);
            setShowForm(!showForm);
          }}
        >
          <Plus size={20} />
        </Button>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="mb-6 animate-slide-up">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editingExpense ? 'Edit Expense' : 'Add New Expense'}
          </h3>
          <TransactionForm
            type="expense"
            onSubmit={handleSubmit}
            initialData={editingExpense || undefined}
            onCancel={() => {
              setShowForm(false);
              setEditingExpense(null);
            }}
          />
        </Card>
      )}

      {/* Expense List */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">All Expenses</h2>
        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading...</p>
        ) : expenses.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No expenses yet. Add your first expense!</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {expenses.map((expense) => (
              <Card key={expense.id} variant="transaction">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-gray-800">{expense.purpose}</h3>
                      <p className="font-bold text-red-600 ml-2">{formatCurrency(expense.amount)}</p>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{expense.category}</p>
                    {expense.description && (
                      <p className="text-sm text-gray-500 mb-2">{expense.description}</p>
                    )}
                    <p className="text-xs text-gray-400">{formatDate(expense.date)}</p>
                  </div>
                  <div className="flex gap-2 ml-3">
                    <button
                      onClick={() => handleEdit(expense)}
                      className="text-primary-600 hover:text-primary-700 p-1"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id!)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <MonthlyChart
          data={chartData}
          title="Monthly Expenses (Last 6 Months)"
          color="#ef4444"
        />
      )}
    </div>
  );
};

export default Expense;
