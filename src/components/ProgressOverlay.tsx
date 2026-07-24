import React from 'react';
import { FileStack, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

interface ProgressOverlayProps {
  isOpen: boolean;
  progressPercent: number;
  statusText: string;
}

export const ProgressOverlay: React.FC<ProgressOverlayProps> = ({
  isOpen,
  progressPercent,
  statusText,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        {/* Icon Header */}
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-xl animate-pulse" />
          <div className="relative w-full h-full bg-slate-800 border border-indigo-500/30 rounded-2xl flex items-center justify-center">
            {progressPercent >= 100 ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
            ) : (
              <FileStack className="w-10 h-10 text-indigo-400 animate-pulse" />
            )}
          </div>
        </div>

        {/* Status Heading */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            {progressPercent >= 100 ? 'PDF Merged Successfully!' : 'Merging Your PDFs'}
          </h3>
          <p className="text-sm text-slate-300 h-10 flex items-center justify-center">
            {statusText}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700/60 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-300 shadow-sm"
              style={{ width: `${Math.max(5, Math.min(100, progressPercent))}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-semibold text-slate-400">
            <span>Processing local memory</span>
            <span className="text-indigo-400 font-mono">{progressPercent}%</span>
          </div>
        </div>

        {/* Security badge note */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-center gap-2 text-xs text-emerald-400 font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>100% Private - No server uploads</span>
        </div>
      </div>
    </div>
  );
};
