import React from 'react';
import { FileStack, ShieldCheck, Heart, Github, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950/80 text-slate-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FileStack className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-200 text-sm">PDF Merge Tool</span>
              <p className="text-slate-400 text-xs">Fast, free & 100% private client-side PDF merger</p>
            </div>
          </div>

          {/* Privacy badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Zero Server Uploads • Processing stays in local RAM</span>
          </div>
        </div>

        {/* SEO keyword tags */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400 text-xs text-center">
          <span>Combine PDFs Online</span>
          <span>•</span>
          <span>Free PDF Joiner</span>
          <span>•</span>
          <span>Offline PDF Merger</span>
          <span>•</span>
          <span>Secure PDF Combination</span>
          <span>•</span>
          <span>Browser-Based Processing</span>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
          <p>© {new Date().getFullYear()} PDF Merge Tool. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with precision using React, Tailwind CSS & PDF-LIB
          </p>
        </div>
      </div>
    </footer>
  );
};
