import React, { useState, useEffect } from 'react';
import { X, FileText, Layers, Calendar, Lock, ShieldCheck, Download, ExternalLink } from 'lucide-react';
import { PDFItem } from '../types';
import { formatBytes } from '../utils/formatters';

interface PreviewModalProps {
  item: PDFItem | null;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ item, onClose }) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (item && item.file) {
      const url = URL.createObjectURL(item.file);
      setObjectUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setObjectUrl(null);
    }
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="max-w-4xl w-full max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-white truncate max-w-lg" title={item.name}>
                {item.name}
              </h3>
              <p className="text-xs text-slate-400">
                {formatBytes(item.size)} • {item.pageCount > 0 ? `${item.pageCount} Pages` : 'Unknown pages'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Specs & PDF Viewer */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* File Spec Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block mb-1">File Size</span>
              <span className="font-semibold text-white">{formatBytes(item.size)}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block mb-1">Page Count</span>
              <span className="font-semibold text-white">{item.pageCount} Pages</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block mb-1">Encryption</span>
              <span className={`font-semibold ${item.isEncrypted ? 'text-amber-400' : 'text-emerald-400'}`}>
                {item.isEncrypted ? 'Password Protected' : 'No Encryption'}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block mb-1">Selected Pages</span>
              <span className="font-semibold text-indigo-400 font-mono">
                {item.pageRange === 'all' || !item.pageRange ? 'All Pages' : item.pageRange}
              </span>
            </div>
          </div>

          {/* Inline PDF Preview Frame */}
          <div className="w-full h-96 sm:h-[450px] bg-slate-950 rounded-xl border border-slate-800 overflow-hidden relative">
            {objectUrl ? (
              <iframe
                src={`${objectUrl}#toolbar=0&navpanes=0`}
                className="w-full h-full border-none"
                title={item.name}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                <FileText className="w-12 h-12 mb-2 opacity-50" />
                <p className="text-sm">Generating PDF preview frame...</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">100% Private local preview</span>
          </div>

          <div className="flex items-center gap-3">
            {objectUrl && (
              <a
                href={objectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full Window</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
