import React, { useState } from 'react';
import Input from './Input';
import Select from './Select';
import TextArea from './TextArea';
import Button from '../common/Button';
import { CATEGORIES } from '../../utils/constants';
import type { Transaction } from '../../types';

interface TransactionFormProps {
  onSubmit: (data: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => void;
  type: 'expense' | 'income' | 'savings';
  initialData?: Transaction;
  onCancel?: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ 
  onSubmit, 
  type,
  initialData,
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    amount: initialData?.amount || 0,
    category: initialData?.category || '',
    purpose: initialData?.purpose || '',
    description: initialData?.description || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      type,
    });
    // Reset form
    if (!initialData) {
      setFormData({
        amount: 0,
        category: '',
        purpose: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Amount"
        type="number"
        value={formData.amount}
        onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
        placeholder="Enter amount"
        required
        min={0}
        step={0.01}
      />

      <Select
        label="Category"
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        options={CATEGORIES}
        required
      />

      <Input
        label="Purpose"
        type="text"
        value={formData.purpose}
        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
        placeholder="Enter purpose"
        required
      />

      <TextArea
        label="Description (Optional)"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        placeholder="Add additional details..."
        rows={3}
      />

      <Input
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        required
      />

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" fullWidth>
          {initialData ? 'Update' : 'Add'} {type.charAt(0).toUpperCase() + type.slice(1)}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default TransactionForm;
