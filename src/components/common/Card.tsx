import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'summary' | 'transaction';
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  variant = 'default',
  onClick 
}) => {
  const baseClasses = 'rounded-xl shadow-card transition-all duration-200';
  
  const variantClasses = {
    default: 'bg-white p-4',
    summary: 'bg-gradient-to-br from-primary-500 to-primary-600 text-white p-6 shadow-soft',
    transaction: 'bg-white p-4 hover:shadow-lg border border-gray-100',
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
