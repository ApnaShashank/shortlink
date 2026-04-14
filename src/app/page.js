'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Shield, 
  BarChart3, 
  AlertCircle, 
  CheckCircle2, 
  X,
  Link2,
  MousePointer2,
  History,
  Layout
} from 'lucide-react';
import ShortenForm from '@/components/ShortenForm';
import LoginDialog from '@/components/LoginDialog';
import RegisterDialog from '@/components/RegisterDialog';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user, token, login, logout } = useAuth();
  const router = useRouter();
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (token) {
      fetchDashboard();
    } else {
      setDashboardData(null);
    }
  }, [token]);

  const fetchDashboard = async () => {
    try {
      const response = await fetch('/api/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      } else {
        logout();
      }
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      
      if (response.ok) {
        login(data.token, data.user);
        setLoginOpen(false);
        showNotification('Welcome back!', 'success');
      } else {
        showNotification(data.error || 'Login failed', 'error');
      }
    } catch (error) {
      showNotification('Network error', 'error');
    }
  };

  const handleRegister = async (name, email, password) => {
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();
      
      if (response.ok) {
        login(data.token, data.user);
        setRegisterOpen(false);
        showNotification('Account created successfully!', 'success');
      } else {
        showNotification(data.error || 'Registration failed', 'error');
      }
    } catch (error) {
      showNotification('Network error', 'error');
    }
  };

  const handleUrlShortened = (data, message, severity) => {
    if (message) {
      showNotification(message, severity);
    }
    if (token && data) {
      fetchDashboard();
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,_#0a0f0d_0%,_#000000_60%)] overflow-x-hidden relative">
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-12 md:gap-20 items-center w-full relative z-10">
        {/* Background Cinematic Glows */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[150%] h-[100%] pointer-events-none opacity-40 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#10b981_0%,_transparent_65%)] blur-[140px]" />
        </div>

        {/* 1. Hero / Intro Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center gap-8 md:gap-12 w-full relative z-10"
        >
          <div className="flex flex-col gap-6 md:gap-8 w-full items-center">
             <h1 className="text-[clamp(4rem,15vw,13rem)] font-black tracking-tighter leading-[0.7] text-white text-center" style={{ fontFamily: 'var(--font-display)' }}>
               Short<span className="text-gradient">een.</span>
             </h1>
             <p className="text-slate-400 text-lg md:text-2xl font-medium leading-[1.2] max-w-2xl mx-auto text-center tracking-tight">
               The cinematic link experience.<br/>
               <span className="text-[10px] text-slate-600 uppercase tracking-[0.5em] mt-6 block font-black">Simple • Fast • Trackable</span>
             </p>
          </div>

          {!user ? (
             <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLoginOpen(true)}
              className="btn-premium px-10 py-4 text-lg shadow-[0_0_50px_rgba(16,185,129,0.2)] rounded-2xl"
             >
               Start Your Journey <ArrowRight className="w-6 h-6 ml-2" />
             </motion.button>
          ) : (
             <div className="flex gap-4">
                {user.email === 'shashank8808108802@gmail.com' && (
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/admin')}
                    className="btn-premium px-8 py-3 text-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-400"
                  >
                     Admin Dashboard
                  </motion.button>
                )}
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className="glass px-8 py-3 text-sm rounded-2xl font-bold hover:bg-white/10"
                >
                   Logout
                </motion.button>
             </div>
          )}
          </motion.div>

        {/* 2. Main Shorten Tool */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-4xl flex justify-center"
        >
           <div className="w-full">
             <ShortenForm 
               token={token}
               onUrlShortened={handleUrlShortened}
             />
           </div>
        </motion.div>
      </div>

      {/* Dialogs */}
      <AnimatePresence>
        {loginOpen && (
          <LoginDialog 
            open={loginOpen}
            onClose={() => setLoginOpen(false)}
            onLogin={handleLogin}
            onSwitchToRegister={() => {
              setLoginOpen(false);
              setRegisterOpen(true);
            }}
          />
        )}
        {registerOpen && (
          <RegisterDialog 
            open={registerOpen}
            onClose={() => setRegisterOpen(false)}
            onRegister={handleRegister}
            onSwitchToLogin={() => {
              setRegisterOpen(false);
              setLoginOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[200]"
          >
            <div className={`glass flex items-center gap-4 px-6 py-4 rounded-2xl border-l-4 shadow-2xl ${notification.type === 'error' ? 'border-l-red-500' : 'border-l-emerald-500'}`}>
              <CheckCircle2 className={`w-6 h-6 ${notification.type === 'error' ? 'text-red-500' : 'text-emerald-500'}`} />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{notification.type === 'error' ? 'Error' : 'Success'}</span>
                <span className="text-xs text-slate-400 font-medium">{notification.message}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
