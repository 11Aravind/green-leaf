import React from 'react';
import type { LucideIcon } from 'lucide-react';
import Card from './Card';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  gradientColors: string;
  formatValue?: (value: number) => string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  amount,
  icon: Icon,
  gradientColors,
  formatValue = (val) => `₹${val.toLocaleString('en-IN')}`,
}) => {
  return (
    <Card variant="summary" className={`bg-gradient-to-br ${gradientColors}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/90 text-xs font-medium mb-1">{title}</p>
          <p className="text-white text-xl font-bold">{formatValue(amount)}</p>
        </div>
        <Icon className="text-white/80" size={24} />
      </div>
    </Card>
  );
};

export default SummaryCard;
