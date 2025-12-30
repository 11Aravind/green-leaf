import React, { useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import { fetchSavings, addSavings, updateSavings, deleteSavings } from '../store/slices/savingsSlice';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import TransactionForm from '../components/forms/TransactionForm';
import MonthlyChart from '../components/charts/MonthlyChart';
import { formatCurrency, formatDate, groupByMonth } from '../utils/helpers';
import { Trash2, Edit2, Plus } from 'lucide-react';
import type { Transaction } from '../types';
import { MONTHS } from '../utils/constants';

const Savings: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: savings, loading, isLoaded } = useAppSelector((state) => state.savings);
  const [showForm, setShowForm] = useState(false);
  const [editingSavings, setEditingSavings] = useState<Transaction | null>(null);

  useEffect(() => {
    if (user?.uid && !isLoaded) {
      dispatch(fetchSavings(user.uid));
    }
  }, [dispatch, user?.uid, isLoaded]);

  const handleSubmit = (data: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => {
    if (user) {
      if (editingSavings) {
        dispatch(updateSavings({ id: editingSavings.id!, data }));
        setEditingSavings(null);
      } else {
        dispatch(addSavings({ ...data, userId: user.uid }));
      }
      setShowForm(false);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this savings record?')) {
      dispatch(deleteSavings(id));
    }
  };

  const handleEdit = (savingsItem: Transaction) => {
    setEditingSavings(savingsItem);
    setShowForm(true);
  };

  // Prepare chart data
  const savingsByMonth = groupByMonth(savings);
  const chartData = Object.keys(savingsByMonth)
    .sort()
    .slice(-6)
    .map(monthKey => {
      const [, month] = monthKey.split('-');
      return {
        name: MONTHS[parseInt(month) - 1],
        value: savingsByMonth[monthKey],
      };
    });

  return (
    <div className="pb-20 px-4 pt-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Savings</h1>
          <p className="text-gray-600 text-sm mt-1">Track your farm savings</p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setEditingSavings(null);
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
            {editingSavings ? 'Edit Savings' : 'Add New Savings'}
          </h3>
          <TransactionForm
            type="savings"
            onSubmit={handleSubmit}
            initialData={editingSavings || undefined}
            onCancel={() => {
              setShowForm(false);
              setEditingSavings(null);
            }}
          />
        </Card>
      )}

      {/* Savings List */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">All Savings</h2>
        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading...</p>
        ) : savings.length === 0 ? (
          <Card>
            <p className="text-center text-gray-500 py-8">No savings yet. Add your first savings!</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {savings.map((savingsItem) => (
              <Card key={savingsItem.id} variant="transaction">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-gray-800">{savingsItem.purpose}</h3>
                      <p className="font-bold text-blue-600 ml-2">{formatCurrency(savingsItem.amount)}</p>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{savingsItem.category}</p>
                    {savingsItem.description && (
                      <p className="text-sm text-gray-500 mb-2">{savingsItem.description}</p>
                    )}
                    <p className="text-xs text-gray-400">{formatDate(savingsItem.date)}</p>
                  </div>
                  <div className="flex gap-2 ml-3">
                    <button
                      onClick={() => handleEdit(savingsItem)}
                      className="text-primary-600 hover:text-primary-700 p-1"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(savingsItem.id!)}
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
          title="Monthly Savings (Last 6 Months)"
          color="#3b82f6"
        />
      )}
    </div>
  );
};

export default Savings;
