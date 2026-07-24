import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, FilePlus, Sparkles, AlertCircle, ShieldAlert } from 'lucide-react';
import { PDFItem } from '../types';
import { inspectPDF } from '../utils/pdf';

interface DropzoneProps {
  onFilesAdded: (newItems: PDFItem[], duplicatesCount: number) => void;
  isLoading: boolean;
}

export const Dropzone: React.FC<DropzoneProps> = ({ onFilesAdded, isLoading }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessingFiles, setIsProcessingFiles] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFileList = async (files: FileList | File[]) => {
    const pdfFiles = Array.from(files).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );

    if (pdfFiles.length === 0) {
      return;
    }

    setIsProcessingFiles(true);

    const newItems: PDFItem[] = [];
    let duplicateCount = 0;

    for (const file of pdfFiles) {
      const inspection = await inspectPDF(file);
      const id = `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      newItems.push({
        id,
        file,
        name: file.name,
        size: file.size,
        pageCount: inspection.pageCount,
        isEncrypted: inspection.isEncrypted,
        pageRange: 'all',
        addedAt: Date.now(),
        error: inspection.error,
      });
    }

    setIsProcessingFiles(false);
    onFilesAdded(newItems, duplicateCount);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFileList(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFileList(e.target.files);
      // Reset input value so same files can be re-selected if needed
      e.target.value = '';
    }
  };

  // Clipboard paste listener for PDFs
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const files = Array.from(e.clipboardData.files).filter((f) =>
        f.name.toLowerCase().endsWith('.pdf')
      );
      if (files.length > 0) {
        await processFileList(files);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={handleFileInputChange}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer group overflow-hidden rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-indigo-400 bg-indigo-500/10 scale-[1.01] shadow-2xl shadow-indigo-500/20'
            : 'border-slate-700/80 hover:border-indigo-500/50 bg-slate-800/40 hover:bg-slate-800/60'
        }`}
      >
        {/* Glow backdrop effect */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center max-w-lg mx-auto">
          {/* Animated upload icon */}
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 ${
              isDragOver
                ? 'bg-indigo-500 text-white scale-110 shadow-lg shadow-indigo-500/40'
                : 'bg-indigo-500/10 text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/20'
            }`}
          >
            {isProcessingFiles || isLoading ? (
              <div className="w-10 h-10 border-3 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <UploadCloud className="w-10 h-10" />
            )}
          </div>

          {/* Heading */}
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            {isDragOver ? 'Drop PDF Files Here' : 'Drag & Drop PDF Files'}
          </h3>

          <p className="text-sm text-slate-300 mb-6 leading-relaxed">
            Select multiple PDF files from your computer or paste from clipboard. <br className="hidden sm:inline" />
            No file size limits. 100% processed locally on your device.
          </p>

          {/* Choose Files Button */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all group-hover:shadow-indigo-500/40">
            <FilePlus className="w-5 h-5" />
            <span>Choose PDF Files</span>
          </div>

          {/* Support hints */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Rearrange & Filter Pages
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
              Password Detection
            </span>
            <span>•</span>
            <span>Paste (Ctrl+V) supported</span>
          </div>
        </div>
      </div>
    </div>
  );
};
