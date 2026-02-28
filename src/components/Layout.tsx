import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  Search, 
  Trophy, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'registration', label: 'Register', icon: UserPlus },
    { id: 'players', label: 'Players', icon: Users },
    { id: 'scout', label: 'Scout', icon: Search },
    { id: 'competitions', label: 'Tourney', icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-apssi-navy flex flex-col md:flex-row pb-20 md:pb-0">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-white/5 p-6 h-screen sticky top-0">
        <div className="reflection-overlay" />
        <div className="flex items-center gap-3 mb-10 relative z-10">
          <div className="w-10 h-10 bg-apssi-red flex items-center justify-center rounded-sm rotate-45 shadow-[0_0_15px_rgba(255,23,68,0.3)]">
            <Trophy className="w-6 h-6 text-white -rotate-45" />
          </div>
          <h1 className="text-xl font-display font-bold tracking-tighter">
            APSSI <span className="text-apssi-red">CONNECT</span>
          </h1>
        </div>

        <nav className="flex-1 space-y-2 relative z-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-sm font-display text-sm transition-all duration-300",
                activeTab === item.id 
                  ? "bg-apssi-red text-white shadow-[0_0_20px_rgba(255,23,68,0.3)]" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/10 space-y-2 relative z-10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-sm font-display text-sm text-slate-400 hover:text-white hover:bg-white/5">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-sm font-display text-sm text-apssi-red hover:bg-apssi-red/10">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 glass-panel sticky top-0 z-50">
        <div className="reflection-overlay" />
        <div className="flex items-center gap-2 relative z-10">
          <Trophy className="w-6 h-6 text-apssi-red" />
          <h1 className="text-lg font-display font-bold">APSSI</h1>
        </div>
        <div className="flex items-center gap-4 relative z-10">
          <Bell className="w-5 h-5 text-slate-400" />
          <div className="w-8 h-8 rounded-full bg-apssi-dark-blue border border-white/10 overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 glass-panel border-t border-white/10 px-2 py-3 flex justify-around items-center z-50">
        <div className="reflection-overlay" />
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300 relative z-10",
              activeTab === item.id ? "text-apssi-red" : "text-slate-500"
            )}
          >
            <item.icon className={cn("w-6 h-6", activeTab === item.id && "drop-shadow-[0_0_8px_rgba(255,23,68,0.5)]")} />
            <span className="text-[10px] font-display font-bold uppercase tracking-tighter">{item.label}</span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="activeTab"
                className="absolute -top-3 w-8 h-1 bg-apssi-red rounded-full"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};
