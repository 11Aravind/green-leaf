import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns';

// Format date for display
export const formatDate = (date: string | Date): string => {
  if (typeof date === 'string') {
    return format(parseISO(date), 'MMM dd, yyyy');
  }
  return format(date, 'MMM dd, yyyy');
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Get current month date range
export const getCurrentMonthRange = () => {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now)
  };
};

// Group transactions by month
export const groupByMonth = (transactions: any[]) => {
  const grouped: { [key: string]: number } = {};
  
  transactions.forEach(transaction => {
    const date = typeof transaction.date === 'string' 
      ? parseISO(transaction.date) 
      : transaction.date.toDate();
    const monthKey = format(date, 'yyyy-MM');
    
    if (!grouped[monthKey]) {
      grouped[monthKey] = 0;
    }
    grouped[monthKey] += transaction.amount;
  });
  
  return grouped;
};

// Calculate total amount
export const calculateTotal = (transactions: any[]): number => {
  return transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
};

// Get month name from date
export const getMonthName = (date: string | Date): string => {
  if (typeof date === 'string') {
    return format(parseISO(date), 'MMMM yyyy');
  }
  return format(date, 'MMMM yyyy');
};

// Filter transactions by current month
export const filterCurrentMonth = (transactions: any[]): any[] => {
  const { start, end } = getCurrentMonthRange();
  
  return transactions.filter(transaction => {
    const date = typeof transaction.date === 'string'
      ? parseISO(transaction.date)
      : transaction.date.toDate();
    return date >= start && date <= end;
  });
};
