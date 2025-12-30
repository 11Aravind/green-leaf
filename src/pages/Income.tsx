import React, { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import { fetchIncome, addIncome, updateIncome, deleteIncome } from '../store/slices/incomeSlice';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import TransactionForm from '../components/forms/TransactionForm';
import MonthlyChart from '../components/charts/MonthlyChart';
import { formatCurrency, formatDate, groupByMonth } from '../utils/helpers';
import { Trash2, Edit2, Plus } from 'lucide-react';
import type { Transaction } from '../types';
import { MONTHS } from '../utils/constants';

const Income: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: income, loading } = useAppSelector((state) => state.income);
  const [showForm, setShowForm] = useState(false);
  const [editingIncome, setEditingIncome] = useState<Transaction | null>(null);

  useEffect(() => {
    if (user) {
      dispatch(fetchIncome(user.uid));
    }
  }, [dispatch, user]);

  const handleSubmit = (data: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => {
    if (user) {
      if (editingIncome) {
        dispatch(updateIncome({ id: editingIncome.id!, data }));
        setEditingIncome(null);
      } else {
        dispatch(addIncome({ ...data, userId: user.uid }));
      }
      setShowForm(false);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this income?')) {
      dispatch(deleteIncome(id));
    }
  };

  const handleEdit = (incomeItem: Transaction) => {
    setEditingIncome(incomeItem);
    setShowForm(true);
  };

  // Prepare chart data
  const incomeByMonth = groupByMonth(income);
  const chartData = Object.keys(incomeByMonth)
    .sort()
    .slice(-6)
    .map(monthKey => {
      const [, month] = monthKey.split('-');
      return {
        name: MONTHS[parseInt(month) - 1],
        value: incomeByMonth[monthKey],
      };
    });

  return (
    <div className="pb-20 px-4 pt-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Income</h1>
          <p className="text-gray-600 text-sm mt-1">Track your farm income</p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setEditingIncome(null);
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
            {editingIncome ? 'Edit Income' : 'Add New Income'}
          </h3>
          <TransactionForm
            type="income"
            onSubmit={handleSubmit}
            initialData={editingIncome || undefined}
            onCancel={() => {
              setShowForm(false);
              setEditingIncome(null);
            }}
          />
        </Card>
      )}

      {/* Income List */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">All Income</h2>
        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading...</p>
        ) : income.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No income yet. Add your first income!</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {income.map((incomeItem) => (
              <Card key={incomeItem.id} variant="transaction">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-gray-800">{incomeItem.purpose}</h3>
                      <p className="font-bold text-green-600 ml-2">{formatCurrency(incomeItem.amount)}</p>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{incomeItem.category}</p>
                    {incomeItem.description && (
                      <p className="text-sm text-gray-500 mb-2">{incomeItem.description}</p>
                    )}
                    <p className="text-xs text-gray-400">{formatDate(incomeItem.date)}</p>
                  </div>
                  <div className="flex gap-2 ml-3">
                    <button
                      onClick={() => handleEdit(incomeItem)}
                      className="text-primary-600 hover:text-primary-700 p-1"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(incomeItem.id!)}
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
          title="Monthly Income (Last 6 Months)"
          color="#2F7566"  // Logo teal color
        />
      )}
    </div>
  );
};

export default Income;
