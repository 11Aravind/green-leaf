import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, TrendingDown, TrendingUp, PiggyBank } from 'lucide-react';

const BottomTabNav: React.FC = () => {
  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/expense', icon: TrendingDown, label: 'Expense' },
    { path: '/income', icon: TrendingUp, label: 'Income' },
    { path: '/savings', icon: PiggyBank, label: 'Savings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-md mx-auto px-4">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive
                    ? 'text-primary-600'
                    : 'text-gray-500 hover:text-primary-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon 
                    size={24} 
                    className={isActive ? 'stroke-[2.5]' : 'stroke-2'}
                  />
                  <span className={`text-xs mt-1 font-medium ${isActive ? 'font-semibold' : ''}`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomTabNav;
