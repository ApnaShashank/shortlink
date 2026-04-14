'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Link2, LogIn, LogOut, LayoutDashboard, User, Zap, Home, LayoutGrid, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar({ onLoginClick, onRegisterClick, onNavigate }) {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-8 left-0 right-0 z-[60] flex justify-center px-6 pointer-events-none">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass pointer-events-auto flex flex-row items-center justify-center gap-1 p-2 rounded-full border border-white/10 shadow-2xl backdrop-blur-3xl min-w-fit"
      >
        {/* Left Actions */}
        <div className="flex flex-row items-center gap-0.5 px-2">
          <button 
            onClick={() => onNavigate('home')}
            className="p-3 text-slate-400 hover:text-white transition-all rounded-full hover:bg-white/10"
            title="Home"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>

        {/* Central Action - "Ask Rubi" Style */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={user ? () => {} : onLoginClick}
          className="flex flex-row items-center gap-2 px-6 py-2.5 bg-white text-black rounded-full font-bold text-sm shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:bg-emerald-50 transition-all mx-2"
        >
          <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-600" />
          <span className="whitespace-nowrap">{user ? 'Shorten Link' : 'Get Started'}</span>
        </motion.button>

        {/* Right Actions */}
        <div className="flex flex-row items-center gap-0.5 px-2">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="p-3 text-slate-400 hover:text-white transition-all rounded-full hover:bg-white/10"
            title="Dashboard"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          
          <div className="w-[1px] h-4 bg-white/20 mx-2" />

          {user ? (
            <button
              onClick={logout}
              className="p-3 text-slate-400 hover:text-red-500 transition-all rounded-full hover:bg-red-500/10"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="p-3 text-slate-400 hover:text-white transition-all rounded-full hover:bg-white/10"
              title="Login"
            >
              <User className="w-5 h-5" />
            </button>
          )}
        </div>
      </motion.div>
    </nav>
  );
}
