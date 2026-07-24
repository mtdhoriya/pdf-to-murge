import React, { useState } from 'react';
import {
  GripVertical,
  FileText,
  Trash2,
  ArrowUp,
  ArrowDown,
  Lock,
  Copy,
  Eye,
  Sliders,
  AlertTriangle,
  Layers,
  HelpCircle
} from 'lucide-react';
import { PDFItem } from '../types';
import { formatBytes } from '../utils/formatters';

interface FileListProps {
  items: PDFItem[];
  onReorder: (newItems: PDFItem[]) => void;
  onRemove: (id: string) => void;
  onUpdatePageRange: (id: string, newRange: string) => void;
  onPreview: (item: PDFItem) => void;
}

export const FileList: React.FC<FileListProps> = ({
  items,
  onReorder,
  onRemove,
  onUpdatePageRange,
  onPreview,
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  if (items.length === 0) return null;

  // Move item up
  const moveUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index - 1];
    newItems[index - 1] = temp;
    onReorder(newItems);
  };

  // Move item down
  const moveDown = (index: number) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + 1];
    newItems[index + 1] = temp;
    onReorder(newItems);
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Transparent or ghost image
    if (e.dataTransfer.setDragImage) {
      const ghost = document.createElement('div');
      ghost.style.opacity = '0';
      document.body.appendChild(ghost);
      e.dataTransfer.setDragImage(ghost, 0, 0);
      setTimeout(() => document.body.removeChild(ghost), 0);
    }
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newItems = [...items];
    const [draggedItem] = newItems.splice(draggedIndex, 1);
    newItems.splice(targetIndex, 0, draggedItem);

    setDraggedIndex(null);
    setDragOverIndex(null);
    onReorder(newItems);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        <span>Files to Merge ({items.length})</span>
        <span className="hidden sm:inline">Drag cards or use arrows to adjust merge order</span>
      </div>

      <div className="space-y-2.5">
        {items.map((item, index) => {
          const isDragging = draggedIndex === index;
          const isOver = dragOverIndex === index;

          return (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={`group relative rounded-xl border p-4 transition-all duration-200 ${
                isDragging
                  ? 'opacity-40 scale-98 border-dashed border-indigo-500 bg-slate-800'
                  : isOver
                  ? 'border-indigo-400 bg-indigo-500/10 shadow-lg shadow-indigo-500/10 scale-[1.01]'
                  : 'border-slate-800 hover:border-slate-700 bg-slate-800/70 hover:bg-slate-800/90'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                {/* Left side: Drag handle, Index badge, Name & Specs */}
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Drag Grip handle */}
                  <div className="cursor-grab active:cursor-grabbing text-slate-500 hover:text-slate-300 p-1 rounded hover:bg-slate-700/50 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>

                  {/* Position Badge */}
                  <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700/60 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0">
                    {index + 1}
                  </span>

                  {/* File icon */}
                  <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>

                  {/* File Metadata */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4
                        className="font-semibold text-sm text-slate-100 truncate max-w-xs sm:max-w-md"
                        title={item.name}
                      >
                        {item.name}
                      </h4>

                      {/* Encrypted warning badge */}
                      {item.isEncrypted && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          <Lock className="w-3 h-3" /> Encrypted
                        </span>
                      )}

                      {/* Duplicate badge */}
                      {item.isDuplicate && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          <Copy className="w-3 h-3" /> Duplicate
                        </span>
                      )}

                      {/* Parse error warning */}
                      {item.error && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          <AlertTriangle className="w-3 h-3" /> {item.error}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span>{formatBytes(item.size)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Layers className="w-3.5 h-3.5 text-indigo-400" />
                        {item.pageCount > 0 ? `${item.pageCount} ${item.pageCount === 1 ? 'Page' : 'Pages'}` : 'Unknown pages'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right side: Page range selector + Quick action buttons */}
                <div className="flex items-center gap-3 self-end md:self-auto shrink-0 w-full md:w-auto justify-between md:justify-end pt-2 md:pt-0 border-t md:border-0 border-slate-700/50">
                  {/* Page range filter input */}
                  <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1 focus-within:border-indigo-500 transition-colors">
                    <Sliders className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-xs text-slate-400 font-medium shrink-0">Pages:</span>
                    <input
                      type="text"
                      value={item.pageRange}
                      onChange={(e) => onUpdatePageRange(item.id, e.target.value)}
                      placeholder="e.g. 1-3, 5"
                      className="w-20 sm:w-28 bg-transparent text-xs text-slate-200 focus:outline-none placeholder:text-slate-500 font-mono"
                      title="Enter page range (e.g. 'all', '1-5', or '1-3, 5-8')"
                    />
                    <div
                      className="cursor-help text-slate-500 hover:text-slate-300"
                      title="Custom page selection: Type 'all' for all pages, or specific pages like '1-3, 5, 8'"
                    >
                      <HelpCircle className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {/* Preview Button */}
                    <button
                      onClick={() => onPreview(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
                      title="Preview PDF details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Move Up */}
                    <button
                      onClick={() => moveUp(index)}
                      disabled={index === 0}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                      title="Move file up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>

                    {/* Move Down */}
                    <button
                      onClick={() => moveDown(index)}
                      disabled={index === items.length - 1}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                      title="Move file down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => onRemove(item.id)}
                      className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors ml-1"
                      title="Remove file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
