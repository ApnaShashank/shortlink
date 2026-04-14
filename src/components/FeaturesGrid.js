'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Fingerprint, 
  QrCode, 
  BarChart3, 
  ShieldCheck, 
  Sparkles,
  MousePointer2,
} from 'lucide-react';

export const features = [
  {
    id: 'instant',
    title: "Instant Shortening",
    description: "Lightning-fast link generation for immediate sharing.",
    icon: <Zap className="w-6 h-6 text-emerald-500" />,
    size: "bento-item-standard",
    glow: "rgba(16, 185, 129, 0.1)"
  },
  {
    id: 'alias',
    title: "Custom Aliases",
    description: "Personalize your links for better branding.",
    icon: <Fingerprint className="w-6 h-6 text-cyan-500" />,
    size: "bento-item-standard",
    glow: "rgba(6, 182, 212, 0.1)"
  },
  {
    id: 'qr',
    title: "Dynamic QR Codes",
    description: "Auto-generated QR codes let users scan and go.",
    icon: <QrCode className="w-6 h-6 text-blue-500" />,
    size: "bento-item-standard",
    glow: "rgba(59, 130, 246, 0.1)"
  },
  {
    id: 'analytics',
    title: "Live Analytics",
    description: "Track Every Click. Understand your audience in real-time.",
    icon: <BarChart3 className="w-6 h-6 text-purple-500" />,
    size: "bento-item-wide",
    glow: "rgba(168, 85, 247, 0.1)"
  },
  {
    id: 'security',
    title: "Secure Auth",
    description: "Enterprise-grade security.",
    icon: <ShieldCheck className="w-6 h-6 text-red-500" />,
    size: "bento-item-standard",
    glow: "rgba(239, 68, 68, 0.1)"
  },
  {
    id: 'premium',
    title: "Premium Experience",
    description: "Modern UI designed for the ultimate UX.",
    icon: <Sparkles className="w-6 h-6 text-yellow-500" />,
    size: "bento-item-standard",
    glow: "rgba(234, 179, 8, 0.1)"
  }
];

export function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`glass bento-item glass-hover ${feature.size}`}
      style={{ '--glow-color': feature.glow }}
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
        {feature.icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
      
      {/* Background Glow */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 blur-[80px] opacity-20" style={{ backgroundColor: feature.glow }} />
    </motion.div>
  );
}

export default function FeaturesGrid() {
  return (
    <div className="flex flex-col gap-12 mt-20">
      <div className="flex flex-col gap-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full self-center"
        >
          <MousePointer2 className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Everything You Need</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
        >
          Powerful Features for <span className="text-gradient">Modern Links</span>
        </motion.h2>
      </div>

      <div className="bento-grid">
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} index={index} />
        ))}
      </div>
    </div>
  );
}
