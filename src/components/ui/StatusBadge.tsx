import React from 'react';
import { cn } from '../../lib/utils';

interface StatusBadgeProps {
  status: 'verified' | 'pending' | 'rejected' | 'active';
  label?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, className }) => {
  const configs = {
    verified: {
      color: 'text-apssi-green',
      bg: 'bg-apssi-green/10',
      border: 'border-apssi-green/30',
      text: 'Verified'
    },
    pending: {
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      text: 'Pending'
    },
    rejected: {
      color: 'text-apssi-red',
      bg: 'bg-apssi-red/10',
      border: 'border-apssi-red/30',
      text: 'Rejected'
    },
    active: {
      color: 'text-sky-400',
      bg: 'bg-sky-400/10',
      border: 'border-sky-400/30',
      text: 'Active'
    }
  };

  const config = configs[status];

  return (
    <div className={cn(
      "inline-flex items-center px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-wider",
      config.bg,
      config.color,
      config.border,
      className
    )}>
      <span className={cn("w-1 h-1 rounded-full mr-1.5 animate-pulse", config.bg.replace('/10', '/100'))} />
      {label || config.text}
    </div>
  );
};
