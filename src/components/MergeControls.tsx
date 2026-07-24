import React from 'react';
import {
  Download,
  SortAsc,
  RotateCcw,
  Trash2,
  Undo2,
  Shuffle,
  CheckCheck,
  FileSpreadsheet,
  Zap,
  Sparkles
} from 'lucide-react';
import { SortMode } from '../types';
import { formatBytes } from '../utils/formatters';

interface MergeControlsProps {
  outputFilename: string;
  onFilenameChange: (name: string) => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
  onReverse: () => void;
  onShuffle: () => void;
  onDeduplicate: () => void;
  onClearAll: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onMerge: () => void;
  totalFiles: number;
  totalPages: number;
  totalSize: number;
  isMerging: boolean;
}

export const MergeControls: React.FC<MergeControlsProps> = ({
  outputFilename,
  onFilenameChange,
  sortMode,
  onSortChange,
  onReverse,
  onShuffle,
  onDeduplicate,
  onClearAll,
  onUndo,
  canUndo,
  onMerge,
  totalFiles,
  totalPages,
  totalSize,
  isMerging,
}) => {
  return (
    <div className="w-full bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
      {/* Top row: Output Filename & Sort Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Output Filename Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Output PDF File Name
          </label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={outputFilename}
              onChange={(e) => onFilenameChange(e.target.value)}
              placeholder="merged_document.pdf"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-medium transition-all"
            />
            <span className="absolute right-3 text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-md">
              .pdf
            </span>
          </div>
        </div>

        {/* Sort Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Auto Sort Order
          </label>
          <div className="relative">
            <select
              value={sortMode}
              onChange={(e) => onSortChange(e.target.value as SortMode)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-medium appearance-none cursor-pointer transition-all"
            >
              <option value="manual">Custom / Drag Order</option>
              <option value="name-asc">Sort by File Name (A to Z)</option>
              <option value="name-desc">Sort by File Name (Z to A)</option>
              <option value="size-asc">Sort by Size (Smallest first)</option>
              <option value="size-desc">Sort by Size (Largest first)</option>
              <option value="pages-asc">Sort by Pages (Fewest first)</option>
              <option value="pages-desc">Sort by Pages (Most first)</option>
              <option value="date-asc">Sort by Added Time (Oldest first)</option>
              <option value="date-desc">Sort by Added Time (Newest first)</option>
            </select>
            <SortAsc className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bulk Tool Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-700/60">
        <div className="flex flex-wrap items-center gap-2">
          {/* Undo Button */}
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-300 hover:text-white disabled:opacity-40 disabled:hover:border-slate-700 transition-all"
            title="Undo last file change (Ctrl+Z)"
          >
            <Undo2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Undo</span>
          </button>

          {/* Reverse Order */}
          <button
            onClick={onReverse}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-300 hover:text-white transition-all"
            title="Reverse current file list order"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Reverse</span>
          </button>

          {/* Shuffle */}
          <button
            onClick={onShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-300 hover:text-white transition-all"
            title="Randomize file order"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            <span>Shuffle</span>
          </button>

          {/* Deduplicate */}
          <button
            onClick={onDeduplicate}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-300 hover:text-white transition-all"
            title="Remove exact duplicate files"
          >
            <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Deduplicate</span>
          </button>
        </div>

        {/* Clear All */}
        <button
          onClick={onClearAll}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-xs font-medium text-rose-400 hover:text-rose-300 transition-all ml-auto"
          title="Remove all uploaded PDF files"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Main Action Banner: Summary Stats & Glowing Merge Button */}
      <div className="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Total stats */}
        <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white">{totalFiles}</span> Files
          </div>
          <span>•</span>
          <div>
            <span className="font-bold text-white">{totalPages}</span> Pages
          </div>
          <span>•</span>
          <div>
            <span className="font-bold text-white">{formatBytes(totalSize)}</span>
          </div>
        </div>

        {/* Big Merge Button */}
        <button
          onClick={onMerge}
          disabled={totalFiles === 0 || isMerging}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 transform active:scale-98"
        >
          {isMerging ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Merging PDFs...</span>
            </>
          ) : (
            <>
              <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span>Merge PDF Files Now</span>
              <Download className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
