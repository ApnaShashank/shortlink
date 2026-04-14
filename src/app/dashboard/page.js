'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Dashboard from '@/components/Dashboard';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    if (!token) {
      router.push('/');
      return;
    }
    
    fetchDashboard();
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

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar 
        onLoginClick={() => router.push('/')}
        onRegisterClick={() => router.push('/')}
        onNavigate={(page) => {}}
      />

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        {/* Welcome Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-[24px] p-8 mb-12 text-center flex flex-col gap-2 relative overflow-hidden"
        >
          {/* Subtle gradient background inside the card */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 z-0 opacity-50" />
          
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
              Shorteen Dashboard <span className="text-emerald-500">📊</span>
            </h1>
            <p className="text-slate-300 font-medium text-lg">
              Track your links performance in real-time.
            </p>
          </div>
        </motion.div>

        <Dashboard 
          dashboardData={dashboardData}
          user={user}
        />
      </div>
    </main>
  );
}
