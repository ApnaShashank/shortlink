'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Link2, 
  MousePointer2, 
  Zap, 
  Calendar, 
  ArrowUpRight, 
  BarChart3,
  ExternalLink,
  PlusCircle,
  History
} from 'lucide-react';

export default function Dashboard({ dashboardData, user }) {
  if (!dashboardData) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const stats = [
    {
      title: "Total URLs",
      value: dashboardData.totalUrls,
      icon: <Link2 className="w-5 h-5 text-emerald-500" />,
      color: "emerald"
    },
    {
      title: "Total Clicks",
      value: dashboardData.totalClicks,
      icon: <MousePointer2 className="w-5 h-5 text-cyan-500" />,
      color: "cyan"
    },
    {
      title: "Account Status",
      value: user?.isPremium ? 'Premium' : 'Free',
      icon: <Zap className="w-5 h-5 text-yellow-500" />,
      color: "yellow"
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass bento-item p-6 flex flex-col gap-4 group hover:scale-[1.02] transition-transform"
          >
            <div className={`w-10 h-10 rounded-xl bg-${stat.color}-500/10 flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.title}</p>
              <h3 className="text-3xl font-extrabold text-white">{stat.value}</h3>
            </div>
            
            {/* Subtle glow on hover */}
            <div className={`absolute -bottom-10 -right-10 w-32 h-32 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity bg-${stat.color}-500`} />
          </motion.div>
        ))}
      </div>

      {/* Recent URLs Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass bento-item bento-item-wide p-8 flex flex-col gap-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
               <History className="w-5 h-5 text-purple-500" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Recent Activity</h2>
          </div>
          
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
             <BarChart3 className="w-4 h-4 text-slate-400" />
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time Data</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {dashboardData.urls && dashboardData.urls.length > 0 ? (
            dashboardData.urls.slice(0, 10).map((urlItem, idx) => (
              <motion.div 
                key={urlItem._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (idx * 0.05) }}
                className="group flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-white/10 transition-all gap-4"
              >
                <div className="flex flex-col gap-1 min-w-0 flex-grow">
                  <div className="flex items-center gap-2">
                    <a 
                      href={`/${urlItem.shortCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 font-bold text-lg hover:text-emerald-300 transition-colors flex items-center gap-1 truncate"
                    >
                      {typeof window !== 'undefined' ? window.location.host : 'shortlink'}/{urlItem.shortCode}
                      <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                  <p className="text-slate-500 text-sm truncate max-w-md">{urlItem.originalUrl}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full">
                      <MousePointer2 className="w-3 h-3 text-emerald-500" />
                      <span className="text-xs font-black text-emerald-500">{urlItem.clicks} Clicks</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 mt-1 uppercase tracking-widest">
                       {new Date(urlItem.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  
                  <a 
                    href={`/${urlItem.shortCode}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-lg text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 flex flex-col items-center gap-4 text-center">
               <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <PlusCircle className="w-8 h-8 text-slate-700" />
               </div>
               <div>
                  <h3 className="text-white font-bold">No URLs yet</h3>
                  <p className="text-slate-500 text-sm">Create your first shortened link to see analytics here.</p>
               </div>
            </div>
          )}
        </div>
      </motion.div>

    </div>
  );
}
