import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Shield, Zap, Target, Activity, ShieldAlert, Dumbbell } from 'lucide-react';
import { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, className, size = 'md' }) => {
  const isLarge = size === 'lg';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={cn(
        "relative aspect-[2/3] overflow-hidden rounded-apssi glass-panel group",
        isLarge ? "w-80" : "w-64",
        player.verified ? "neon-glow-green" : "neon-glow-red",
        className
      )}
    >
      <div className="reflection-overlay" />
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-apssi-dark-blue/50 to-apssi-navy/90 z-0" />
      
      {/* Top Section: Rating & Position */}
      <div className="absolute top-4 left-4 z-10 flex flex-col items-center">
        <div className="text-4xl font-display font-bold text-white leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          {player.overall}
        </div>
        <div className="text-sm font-display font-bold text-apssi-red uppercase tracking-tighter">
          {player.position}
        </div>
        <div className="mt-2 w-8 h-px bg-white/20" />
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg" 
          alt="ID" 
          className="w-6 mt-2 shadow-sm border border-white/10"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Player Image */}
      <div className="absolute inset-0 z-0 flex items-end justify-center">
        <img
          src={player.photoUrl}
          alt={player.name}
          className="h-[85%] object-contain object-bottom grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Bottom Section: Name & Stats */}
      <div className="absolute bottom-0 inset-x-0 z-20 p-5 bg-gradient-to-t from-apssi-navy via-apssi-navy/90 to-transparent">
        <div className="text-center mb-3">
          <h3 className="text-xl font-display font-bold text-white truncate px-2 tracking-tight">
            {player.name}
          </h3>
          <p className="text-[10px] text-apssi-green font-bold uppercase tracking-widest">
            {player.team}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border-t border-white/10 pt-3">
          <StatItem label="PAC" value={player.stats.pace} />
          <StatItem label="DRI" value={player.stats.dribbling} />
          <StatItem label="SHO" value={player.stats.shooting} />
          <StatItem label="DEF" value={player.stats.defending} />
          <StatItem label="PAS" value={player.stats.passing} />
          <StatItem label="PHY" value={player.stats.physical} />
        </div>
      </div>

      {/* Verification Badge */}
      {player.verified && (
        <div className="absolute top-4 right-4 z-20">
          <div className="bg-apssi-green p-1 rounded-full shadow-[0_0_10px_rgba(0,200,83,0.5)]">
            <Shield className="w-4 h-4 text-white" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

const StatItem = ({ label, value }: { label: string; value: number }) => (
  <div className="flex justify-between items-center">
    <span className="text-[10px] font-display font-medium text-slate-400 uppercase tracking-tighter">{label}</span>
    <span className="text-xs font-bold text-white">{value}</span>
  </div>
);
