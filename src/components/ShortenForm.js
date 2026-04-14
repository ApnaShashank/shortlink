'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Link2, 
  Copy, 
  QrCode, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  ExternalLink,
  Loader2,
  ChevronRight
} from 'lucide-react';

export default function ShortenForm({ token, onUrlShortened }) {
  const [url, setUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleShorten = async () => {
    if (!url.trim()) {
      onUrlShortened(null, 'Please enter a URL', 'error');
      return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      onUrlShortened(null, 'Please enter a valid URL starting with http:// or https://', 'error');
      return;
    }

    setLoading(true);
    setShortUrl(''); // Clear previous result to trigger effect again if needed
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          originalUrl: url,
          customAlias: customAlias || undefined
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setShortUrl(data.shortUrl);
        setQrCode(data.qrCode);
        setCustomAlias('');
        setUrl('');
        onUrlShortened(data, 'URL shortened successfully!', 'success');
      } else {
        onUrlShortened(null, data.error || 'Failed to shorten URL', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      onUrlShortened(null, 'Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onUrlShortened(null, 'Copied to clipboard!', 'success');
  };

  const downloadQRCode = () => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = 'qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass bento-item bento-item-wide relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Sparkles className="w-24 h-24 text-emerald-500" />
        </div>

        <div className="flex flex-col gap-6 relative z-10">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-emerald-500" />
             </div>
             <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Transform Your Links</h2>
                <p className="text-slate-400 text-sm">Create short, powerful, and trackable URLs in seconds.</p>
             </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="Paste your long URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="input-premium w-full pl-12"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-stretch">
              <input
                type="text"
                placeholder="Custom alias (optional)"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                className="input-premium flex-grow basis-2/3"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleShorten}
                disabled={loading || !url.trim()}
                className="btn-premium whitespace-nowrap flex-grow basis-1/3 py-4"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ChevronRight className="w-5 h-5" />}
                {loading ? 'Processing...' : 'Shorten Now'}
              </motion.button>
            </div>

            {/* Advanced Options Toggle */}
            <div className="flex flex-col gap-3 pt-6 border-t border-white/5">
               <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-[11px] font-black text-slate-500 hover:text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-2 transition-all w-fit group"
               >
                 <div className="p-1 rounded bg-white/5 group-hover:bg-emerald-500/10">
                   <Sparkles className="w-3 h-3 text-emerald-500" />
                 </div>
                 {showAdvanced ? 'Hide' : 'Show'} Advanced Options
               </button>
               
               <AnimatePresence>
                 {showAdvanced && (
                   <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                   >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
                        <div className="flex flex-col gap-2">
                           <label className="text-[10px] font-bold text-slate-500 uppercase">Link Expiration</label>
                           <select className="input-premium py-2 text-xs opacity-50 cursor-not-allowed" disabled>
                              <option>Never</option>
                              <option>1 Day (Premium)</option>
                              <option>7 Days (Premium)</option>
                           </select>
                        </div>
                        <div className="flex flex-col gap-2">
                           <label className="text-[10px] font-bold text-slate-500 uppercase">Password Protection</label>
                           <input 
                            type="password" 
                            placeholder="Set password (Premium)" 
                            className="input-premium py-2 text-xs opacity-50 cursor-not-allowed" 
                            disabled 
                           />
                        </div>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {shortUrl && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="glass bento-item col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="font-bold text-white">Magic Link Ready</span>
                </div>
                <a 
                  href={shortUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-emerald-500 hover:text-emerald-400 text-sm flex items-center gap-1 font-medium transition-colors"
                >
                  Visit <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10 group">
                <code className="text-emerald-400 font-mono text-base flex-grow break-all">{shortUrl}</code>
                <button 
                  onClick={handleCopy}
                  className={`p-2 rounded-lg transition-all ${copied ? 'bg-emerald-500 text-white' : 'hover:bg-white/10 text-slate-400'}`}
                >
                  {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="glass bento-item flex flex-col items-center justify-center gap-3 relative overflow-hidden group">
               <div className="absolute inset-0 bg-emerald-500 opacity-0 group-hover:opacity-[0.03] transition-opacity" />
               
               {qrCode && (
                 <>
                   <div className="bg-white p-1.5 rounded-xl shadow-2xl">
                     <img src={qrCode} alt="QR Code" className="w-24 h-24" />
                   </div>
                   <button 
                    onClick={downloadQRCode}
                    className="flex items-center gap-2 text-slate-400 hover:text-white text-xs font-semibold transition-colors"
                   >
                     <Download className="w-3 h-3" />
                     Download QR
                   </button>
                 </>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
