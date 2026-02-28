import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { PlayerCard } from './components/PlayerCard';
import { ECard } from './components/ECard';
import { MetricCard } from './components/ui/MetricCard';
import { StatusBadge } from './components/ui/StatusBadge';
import { PlayerAvatarFrame } from './components/ui/PlayerAvatarFrame';
import { Player } from './types';
import { cn } from './lib/utils';
import { 
  TrendingUp, 
  Users, 
  Trophy, 
  Activity, 
  Plus, 
  Search, 
  Filter,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Shield,
  Zap,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_PLAYERS: Player[] = [
  {
    id: '1',
    name: 'RAFAEL RAMADHAN',
    birthDate: '2014-05-12',
    registrationNumber: 'AP-2024-001',
    team: 'PERSIJA ACADEMY',
    position: 'ST',
    photoUrl: 'https://picsum.photos/seed/player1/400/600',
    verified: true,
    overall: 88,
    stats: { pace: 92, shooting: 89, passing: 78, dribbling: 85, defending: 45, physical: 82 }
  },
  {
    id: '2',
    name: 'DIMAS SETIAWAN',
    birthDate: '2014-08-22',
    registrationNumber: 'AP-2024-002',
    team: 'ASIOP TRAINING AID',
    position: 'CM',
    photoUrl: 'https://picsum.photos/seed/player2/400/600',
    verified: true,
    overall: 84,
    stats: { pace: 78, shooting: 75, passing: 88, dribbling: 82, defending: 70, physical: 75 }
  },
  {
    id: '3',
    name: 'KEVIN PRATAMA',
    birthDate: '2014-02-10',
    registrationNumber: 'AP-2024-003',
    team: 'FARMEL FC',
    position: 'CB',
    photoUrl: 'https://picsum.photos/seed/player3/400/600',
    verified: false,
    overall: 81,
    stats: { pace: 72, shooting: 50, passing: 65, dribbling: 60, defending: 88, physical: 85 }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-display font-bold text-white">Command Center</h2>
          <p className="text-slate-400 text-sm font-medium">KU-12 National Ecosystem Monitoring</p>
        </div>
        <div className="hidden md:block">
          <StatusBadge status="active" label="Live Season 24/25" />
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          label="Total Registered" 
          value="1,284" 
          subValue="Players KU-12" 
          icon={Users} 
          trend="up"
          color="red" 
        />
        <MetricCard 
          label="Verified Scouts" 
          value="42" 
          subValue="Active in Field" 
          icon={Search} 
          trend="up"
          color="green" 
        />
        <MetricCard 
          label="Current Match" 
          value="Week 04" 
          subValue="APSSI National League" 
          icon={Trophy} 
        />
        <MetricCard 
          label="Talent Index" 
          value="8.4" 
          subValue="Avg. Potential" 
          icon={Activity} 
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Featured Talents Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold flex items-center gap-2">
              <Zap className="w-6 h-6 text-apssi-red" />
              Elite Prospects
            </h2>
            <button className="text-apssi-red text-xs font-display font-bold uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
              Scouting Database <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-6 snap-x no-scrollbar">
            {MOCK_PLAYERS.map(player => (
              <div key={player.id} className="snap-center" onClick={() => setSelectedPlayer(player)}>
                <PlayerCard player={player} className="cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Status */}
        <div className="glass-panel p-6 rounded-apssi space-y-6 relative overflow-hidden">
          <div className="reflection-overlay" />
          <h2 className="text-xl font-display font-bold relative z-10">Registration Hub</h2>
          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-sm border border-white/5">
              <div className="flex items-center gap-3">
                <PlayerAvatarFrame src="https://picsum.photos/seed/user/100/100" alt="User" size="sm" verified />
                <div>
                  <p className="text-xs font-bold">MANAGER PROFILE</p>
                  <p className="text-[10px] text-slate-400">PERSIJA ACADEMY</p>
                </div>
              </div>
              <StatusBadge status="verified" />
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-display text-slate-400 uppercase tracking-widest">Pending Tasks</p>
              <div className="space-y-2">
                <TaskItem label="Verify 4 New Players" icon={Users} />
                <TaskItem label="Upload Match Report" icon={Activity} />
                <TaskItem label="Renew Scout License" icon={Shield} />
              </div>
            </div>
          </div>
          <button className="w-full btn-apssi-primary relative z-10">
            <Plus className="w-5 h-5" />
            New Registration
          </button>
        </div>
      </div>
    </div>
  );

  const renderScoutMode = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold">Talent Discovery</h2>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Filtering KU-12 National Database</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search player name..." 
              className="bg-white/5 border border-white/10 rounded-sm pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-apssi-red w-full md:w-64 font-sans"
            />
          </div>
          <button className="bg-white/5 p-2 rounded-sm border border-white/10 hover:bg-white/10 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {MOCK_PLAYERS.map(player => (
          <PlayerCard key={player.id} player={player} />
        ))}
        {/* Mock more players */}
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="opacity-30 grayscale pointer-events-none">
            <PlayerCard 
              player={{
                ...MOCK_PLAYERS[0],
                id: `mock-${i}`,
                name: 'LOCKED PROFILE',
                overall: 0,
                verified: false
              }} 
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderRegistration = () => (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-display font-bold">Digital Onboarding</h2>
        <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">KU-12 National Competition Season 2024/2025</p>
      </div>

      <div className="glass-panel p-8 rounded-apssi space-y-8 relative overflow-hidden">
        <div className="reflection-overlay" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <InputGroup label="Full Name" placeholder="Enter player name" />
          <InputGroup label="Birth Date" type="date" />
          <InputGroup label="Position" placeholder="e.g. Forward, Midfielder" />
          <InputGroup label="Current Team" placeholder="Select Academy" />
        </div>
        
        <div className="space-y-3 relative z-10">
          <label className="text-[10px] font-display text-slate-400 uppercase tracking-widest font-medium">Identity Documents (PDF/JPG)</label>
          <div className="border-2 border-dashed border-white/10 rounded-apssi p-12 text-center hover:border-apssi-red transition-all cursor-pointer bg-white/5 group">
            <Plus className="w-10 h-10 mx-auto mb-3 text-slate-500 group-hover:text-apssi-red transition-colors" />
            <p className="text-sm text-slate-400 font-medium">Drag & drop files or click to upload</p>
            <p className="text-[10px] text-slate-600 mt-2">Birth Certificate, Family Card, School Report</p>
          </div>
        </div>

        <button className="w-full btn-apssi-primary py-4 text-lg relative z-10">
          Submit Registration
        </button>
      </div>
    </div>
  );

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'scout' && renderScoutMode()}
          {activeTab === 'registration' && renderRegistration()}
          {activeTab === 'players' && (
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl font-display font-bold">E-Player Cards</h2>
                  <p className="text-slate-400 text-sm font-medium">Verified Digital Identity KU-12</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {MOCK_PLAYERS.filter(p => p.verified).map(player => (
                  <ECard key={player.id} player={player} />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Player Detail Modal */}
      <AnimatePresence>
        {selectedPlayer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-apssi-navy/95 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, rotateY: -10 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotateY: 10 }}
              className="glass-panel max-w-4xl w-full rounded-apssi overflow-hidden flex flex-col md:flex-row relative"
            >
              <div className="reflection-overlay" />
              <div className="md:w-1/2 p-8 flex items-center justify-center bg-apssi-dark-blue/50 relative z-10">
                <PlayerCard player={selectedPlayer} size="lg" />
              </div>
              <div className="md:w-1/2 p-8 space-y-6 relative z-10">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-4xl font-display font-bold text-white leading-tight">{selectedPlayer.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-apssi-red font-bold uppercase tracking-tighter">{selectedPlayer.team}</p>
                      <StatusBadge status="verified" />
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedPlayer(null)} 
                    className="p-2 rounded-full hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
                  >
                    <Plus className="w-8 h-8 rotate-45" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <DetailItem label="Registration ID" value={selectedPlayer.registrationNumber} />
                  <DetailItem label="Age Group" value="KU-12 (2014)" />
                  <DetailItem label="Matches Played" value="12" />
                  <DetailItem label="Goals / Assists" value="8 / 4" />
                </div>

                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xs uppercase tracking-widest text-slate-500">Performance Index</h3>
                  <div className="space-y-3">
                    <ProgressBar label="Technical" value={85} />
                    <ProgressBar label="Tactical" value={72} />
                    <ProgressBar label="Physical" value={90} />
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex gap-4">
                  <button className="flex-1 btn-apssi-primary">Download Report</button>
                  <button className="flex-1 btn-apssi-outline">Contact Manager</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

const TaskItem = ({ label, icon: Icon }: any) => (
  <div className="flex items-center justify-between p-3 bg-white/5 rounded-sm border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <Icon className="w-4 h-4 text-slate-500 group-hover:text-apssi-red transition-colors" />
      <span className="text-xs font-medium text-slate-300">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-600" />
  </div>
);

const InputGroup = ({ label, type = "text", placeholder }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-display text-slate-400 uppercase tracking-widest font-medium">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder}
      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-apssi-red transition-all font-sans placeholder:text-slate-600"
    />
  </div>
);

const DetailItem = ({ label, value }: any) => (
  <div>
    <p className="text-[10px] font-display text-slate-500 uppercase tracking-widest font-medium mb-1">{label}</p>
    <p className="text-sm font-bold text-white uppercase">{value}</p>
  </div>
);

const ProgressBar = ({ label, value }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
      <span className="text-slate-400">{label}</span>
      <span className="text-white">{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-apssi-red to-red-400 shadow-[0_0_10px_rgba(255,23,68,0.3)]"
      />
    </div>
  </div>
);
