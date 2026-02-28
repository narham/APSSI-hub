import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down';
  color?: 'green' | 'red' | 'blue';
}

export const MetricCard: React.FC<MetricCardProps> = ({ 
  label, 
  value, 
  subValue, 
  icon: Icon, 
  trend,
  color = 'blue'
}) => {
  const colorClasses = {
    green: 'text-apssi-green',
    red: 'text-apssi-red',
    blue: 'text-sky-400'
  };

  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-panel p-6 rounded-apssi relative overflow-hidden group"
    >
      <div className="reflection-overlay" />
      
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-sm bg-white/5 border border-white/10">
          <Icon className={cn("w-6 h-6", colorClasses[color])} />
        </div>
        {trend && (
          <div className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded-full",
            trend === 'up' ? "bg-apssi-green/20 text-apssi-green" : "bg-apssi-red/20 text-apssi-red"
          )}>
            {trend === 'up' ? '↑' : '↓'} 12%
          </div>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mb-1">
          {label}
        </p>
        <h3 className="text-3xl font-display font-bold text-white leading-none">
          {value}
        </h3>
        {subValue && (
          <p className="text-[10px] font-semibold text-slate-500 uppercase mt-2">
            {subValue}
          </p>
        )}
      </div>

      {/* Background Accent Gradient */}
      <div className={cn(
        "absolute -bottom-8 -right-8 w-24 h-24 blur-3xl opacity-10 rounded-full",
        color === 'green' ? "bg-apssi-green" : color === 'red' ? "bg-apssi-red" : "bg-apssi-dark-blue"
      )} />
    </motion.div>
  );
};
