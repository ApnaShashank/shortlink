'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Link2, 
  MousePointer2, 
  Zap, 
  Crown, 
  CheckCircle, 
  XCircle,
  Clock,
  TrendingUp,
  Shield,
  LogOut,
  BarChart3
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [adminData, setAdminData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, requests

  useEffect(() => {
    // Check if user is admin
    if (token && user) {
      fetchAdminData();
    } else if (!user) {
      router.push('/');
    }
  }, [token, user]);

  const fetchAdminData = async () => {
    try {
      const response = await fetch('/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAdminData(data.data);
      } else {
        const errData = await response.json();
        alert(`Admin Denied: ${response.status} - ${errData.error}`);
        router.push('/');
      }
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
      alert(`Admin Fetch Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handlePremiumAction = async (userId, action) => {
    try {
      const response = await fetch('/api/admin/premium', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ userId, action })
      });

      if (response.ok) {
        // Refresh data
        fetchAdminData();
      } else {
        alert('Failed to update premium status');
      }
    } catch (error) {
      console.error('Premium action error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-lg font-semibold">Loading Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!adminData) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#0a0f0d_0%,_#000000_60%)]">
      {/* Background Cinematic Glows */}
      <div className="fixed top-[10%] left-1/2 -translate-x-1/2 w-[150%] h-[100%] pointer-events-none opacity-20 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#10b981_0%,_transparent_65%)] blur-[140px]" />
      </div>

      <Navbar onLoginClick={() => {}} onRegisterClick={() => {}} onNavigate={(page) => router.push(page === 'dashboard' ? '/dashboard' : '/')} />
      
      <main className="container mx-auto px-6 py-24 relative z-10 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-white mb-2">Admin Dashboard</h1>
                <p className="text-slate-400">Manage users and premium approvals</p>
              </div>
            </div>
            
            <button
              onClick={() => router.push('/dashboard')}
              className="px-6 py-3 glass rounded-xl text-white font-semibold hover:bg-white/10 transition-all"
            >
              User Dashboard
            </button>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-blue-500" />
              <span className="text-3xl font-bold text-white">{adminData.stats.totalUsers}</span>
            </div>
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Total Users</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Crown className="w-8 h-8 text-yellow-500" />
              <span className="text-3xl font-bold text-white">{adminData.stats.premiumUsers}</span>
            </div>
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Premium Users</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <Link2 className="w-8 h-8 text-emerald-500" />
              <span className="text-3xl font-bold text-white">{adminData.stats.totalUrls}</span>
            </div>
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Total URLs</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <MousePointer2 className="w-8 h-8 text-cyan-500" />
              <span className="text-3xl font-bold text-white">{adminData.stats.totalClicks}</span>
            </div>
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Total Clicks</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8 text-orange-500" />
              <span className="text-3xl font-bold text-white">{adminData.pendingPremiumRequests.length}</span>
            </div>
            <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Pending Requests</p>
            
            {adminData.pendingPremiumRequests.length > 0 && (
              <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            )}
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="glass rounded-2xl mb-6 overflow-hidden">
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 px-6 py-4 font-bold transition-all ${
                activeTab === 'overview' 
                  ? 'bg-emerald-500/20 text-emerald-500 border-b-2 border-emerald-500' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Overview
              </div>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 px-6 py-4 font-bold transition-all ${
                activeTab === 'users' 
                  ? 'bg-emerald-500/20 text-emerald-500 border-b-2 border-emerald-500' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Users className="w-5 h-5" />
                All Users
              </div>
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 px-6 py-4 font-bold transition-all relative ${
                activeTab === 'requests' 
                  ? 'bg-emerald-500/20 text-emerald-500 border-b-2 border-emerald-500' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Crown className="w-5 h-5" />
                Premium Requests
              </div>
              {adminData.pendingPremiumRequests.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Quick Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">User Distribution</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Crown className="w-5 h-5 text-yellow-500" />
                      <span className="text-white font-semibold">Premium Users</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{adminData.stats.premiumUsers}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="text-white font-semibold">Free Users</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{adminData.stats.freeUsers}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-4">Platform Statistics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Link2 className="w-5 h-5 text-emerald-500" />
                      <span className="text-white font-semibold">URLs Shortened</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{adminData.stats.totalUrls}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <MousePointer2 className="w-5 h-5 text-cyan-500" />
                      <span className="text-white font-semibold">Total Clicks</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{adminData.stats.totalClicks}</span>
                  </div>
                </div>
              </div>
            </div>

            {adminData.pendingPremiumRequests.length > 0 && (
              <div className="mt-8 p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl border border-orange-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Clock className="w-8 h-8 text-orange-500" />
                    <div>
                      <h3 className="text-xl font-bold text-white">Pending Premium Requests</h3>
                      <p className="text-slate-400 mt-1">You have {adminData.pendingPremiumRequests.length} users waiting for approval</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('requests')}
                    className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all"
                  >
                    View Requests
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-white/10">
              <h2 className="text-2xl font-bold text-white">All Users ({adminData.users.length})</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">URLs</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Clicks</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {adminData.users.map((u, idx) => (
                    <motion.tr
                      key={u._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                            {u.email[0].toUpperCase()}
                          </div>
                          <span className="text-white font-semibold">{u.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {u.isPremium ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-yellow-500/20 text-yellow-500">
                            <Crown className="w-3 h-3" />
                            Premium
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-500">
                            <Users className="w-3 h-3" />
                            Free
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-white font-bold">{u.totalUrls}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-white font-bold">{u.totalClicks}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-slate-400 text-sm">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {u.isPremium ? (
                            <button
                              onClick={() => handlePremiumAction(u._id, 'revoke')}
                              className="px-3 py-1 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition-all text-sm font-bold"
                            >
                              Revoke
                            </button>
                          ) : (
                            <button
                              onClick={() => handlePremiumAction(u._id, 'approve')}
                              className="px-3 py-1 bg-emerald-500/20 text-emerald-500 rounded-lg hover:bg-emerald-500/30 transition-all text-sm font-bold"
                            >
                              Grant
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'requests' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-white/10">
              <h2 className="text-2xl font-bold text-white">Premium Requests ({adminData.pendingPremiumRequests.length})</h2>
              <p className="text-slate-400 mt-1">Review and approve/reject premium access requests</p>
            </div>
            
            {adminData.pendingPremiumRequests.length === 0 ? (
              <div className="p-12 text-center">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No Pending Requests</h3>
                <p className="text-slate-400">All premium requests have been processed</p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                {adminData.pendingPremiumRequests.map((req, idx) => (
                  <motion.div
                    key={req.userId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 bg-white/5 rounded-2xl border border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-lg">
                          {req.email[0].toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{req.email}</h3>
                          <p className="text-slate-400 text-sm">
                            Requested: {new Date(req.requestedAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handlePremiumAction(req.userId, 'approve')}
                          className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Approve
                        </button>
                        <button
                          onClick={() => handlePremiumAction(req.userId, 'reject')}
                          className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all"
                        >
                          <XCircle className="w-5 h-5" />
                          Reject
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}
