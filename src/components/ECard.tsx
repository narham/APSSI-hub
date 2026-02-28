import React from 'react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Share2, ShieldCheck, Calendar, MapPin } from 'lucide-react';
import { Player } from '../types';

interface ECardProps {
  player: Player;
}

export const ECard: React.FC<ECardProps> = ({ player }) => {
  return (
    <div className="max-w-sm mx-auto">
      <motion.div 
        initial={{ rotateY: 90 }}
        animate={{ rotateY: 0 }}
        className="relative aspect-[1.6/1] w-full glass-panel rounded-xl overflow-hidden neon-border-green p-6"
      >
        {/* Card Background Patterns */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-apssi-red/10 blur-3xl rounded-full -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-apssi-green/10 blur-3xl rounded-full -ml-16 -mb-16" />
        
        <div className="relative z-10 flex h-full gap-6">
          {/* Left: Photo & QR */}
          <div className="flex flex-col justify-between">
            <div className="w-24 h-24 rounded-lg border-2 border-white/20 overflow-hidden bg-navy-800">
              <img 
                src={player.photoUrl} 
                alt={player.name} 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-white p-1 rounded-sm w-fit">
              <QRCodeSVG value={`apssi-player-${player.id}`} size={48} />
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex-1 flex flex-col justify-between py-1">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-apssi-red text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase">KU-12</span>
                <span className="text-[10px] font-display text-slate-400 uppercase tracking-widest">Official Player Card</span>
              </div>
              <h2 className="text-xl font-display font-bold leading-tight truncate">{player.name}</h2>
              <p className="text-apssi-green text-xs font-semibold uppercase tracking-tighter">{player.team}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <Calendar className="w-3 h-3" />
                <span>DOB: {player.birthDate}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3 h-3 text-apssi-green" />
                <span className="text-apssi-green font-bold">ID: {player.registrationNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Watermark Logo */}
        <div className="absolute bottom-4 right-4 opacity-20">
          <h1 className="text-2xl font-display font-black italic">APSSI</h1>
        </div>
      </motion.div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <button className="btn-primary flex items-center justify-center gap-2 text-sm">
          <Download className="w-4 h-4" />
          Download
        </button>
        <button className="btn-outline flex items-center justify-center gap-2 text-sm">
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>
    </div>
  );
};
