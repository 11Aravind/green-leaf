import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import { fetchExpenses } from '../store/slices/expenseSlice';
import { fetchIncome } from '../store/slices/incomeSlice';
import { fetchSavings } from '../store/slices/savingsSlice';
import Card from '../components/common/Card';
import SummaryCard from '../components/common/SummaryCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency, calculateTotal, groupByMonth, filterCurrentMonth } from '../utils/helpers';
import { TrendingDown, TrendingUp, PiggyBank, Wallet } from 'lucide-react';
import { MONTHS } from '../utils/constants';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { items: expenses } = useAppSelector((state) => state.expenses);
  const { items: income } = useAppSelector((state) => state.income);
  const { items: savings } = useAppSelector((state) => state.savings);

  useEffect(() => {
    if (user) {
      dispatch(fetchExpenses(user.uid));
      dispatch(fetchIncome(user.uid));
      dispatch(fetchSavings(user.uid));
    }
  }, [dispatch, user]);

  // Filter current month data
  const currentMonthExpenses = filterCurrentMonth(expenses);
  const currentMonthIncome = filterCurrentMonth(income);
  
  // Calculate totals for current month
  const totalExpenses = calculateTotal(currentMonthExpenses);
  const totalIncome = calculateTotal(currentMonthIncome);
  const totalSavings = calculateTotal(savings); // All-time savings
  const balance = totalIncome - totalExpenses;

  // Prepare chart data for last 6 months
  const expensesByMonth = groupByMonth(expenses);
  const incomeByMonth = groupByMonth(income);
  
  const chartData = Object.keys({ ...expensesByMonth, ...incomeByMonth })
    .sort()
    .slice(-6)
    .map(monthKey => {
      const [, month] = monthKey.split('-');
      return {
        name: MONTHS[parseInt(month) - 1],
        Expenses: expensesByMonth[monthKey] || 0,
        Income: incomeByMonth[monthKey] || 0,
      };
    });

  const summaryCards = [
    {
      title: 'Income (This Month)',
      amount: totalIncome,
      icon: TrendingUp,
      gradientColors: 'from-green-500 to-green-600',
    },
    {
      title: 'Expenses (This Month)',
      amount: totalExpenses,
      icon: TrendingDown,
      gradientColors: 'from-red-500 to-red-600',
    },
    {
      title: 'Total Savings',
      amount: totalSavings,
      icon: PiggyBank,
      gradientColors: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Balance',
      amount: balance,
      icon: Wallet,
      gradientColors: balance >= 0 ? 'from-primary-500 to-primary-600' : 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="pb-20 px-4 pt-6 max-w-md mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Greenleaf Kerala</h1>
        <p className="text-gray-600 text-sm mt-1">Farm Expense Tracker</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {summaryCards.map((card, index) => (
          <SummaryCard
            key={index}
            title={card.title}
            amount={card.amount}
            icon={card.icon}
            gradientColors={card.gradientColors}
          />
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Recent Activity</h2>
        <div className="space-y-2">
          {[...expenses, ...income, ...savings]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 5)
            .map((transaction, index) => (
              <Card key={index} variant="transaction">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">{transaction.purpose}</p>
                    <p className="text-sm text-gray-500">{transaction.category}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 
                      transaction.type === 'expense' ? 'text-red-600' : 'text-blue-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-xs text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                  </div>
                </div>
              </Card>
            ))}
          {[...expenses, ...income, ...savings].length === 0 && (
            <Card>
              <p className="text-center text-gray-500 py-4">No transactions yet</p>
            </Card>
          )}
        </div>
      </div>

      {/* Monthly Bar Chart */}
      {chartData.length > 0 && (
        <Card className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Overview (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px'
                }}
                formatter={(value) => value ? `₹${value.toLocaleString('en-IN')}` : '₹0'}
              />
              <Legend />
              <Bar dataKey="Income" fill="#2F7566" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
