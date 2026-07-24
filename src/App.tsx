import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { Dropzone } from './components/Dropzone';
import { FileList } from './components/FileList';
import { MergeControls } from './components/MergeControls';
import { ProgressOverlay } from './components/ProgressOverlay';
import { PreviewModal } from './components/PreviewModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { ToastContainer } from './components/ToastContainer';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';

import { PDFItem, SortMode, Toast } from './types';
import { sanitizeFilename } from './utils/formatters';
import { mergePDFs } from './utils/pdf';

export default function App() {
  const [items, setItems] = useState<PDFItem[]>([]);
  const [history, setHistory] = useState<PDFItem[][]>([]);
  const [outputFilename, setOutputFilename] = useState<string>('merged_document.pdf');
  const [sortMode, setSortMode] = useState<SortMode>('manual');
  
  // Merge status & modal states
  const [isMerging, setIsMerging] = useState<boolean>(false);
  const [mergeProgress, setMergeProgress] = useState<number>(0);
  const [mergeStatusText, setMergeStatusText] = useState<string>('');
  
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Modals
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<PDFItem | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Hidden file input ref for shortcut Ctrl+O
  const hiddenFileInputRef = useRef<HTMLInputElement>(null);

  // Add toast helper
  const addToast = useCallback((type: Toast['type'], title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: Toast = { id, type, title, message };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss after 5s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Save current state to history before modifications
  const pushHistory = useCallback(() => {
    setHistory((prev) => {
      const updated = [...prev, items];
      if (updated.length > 20) updated.shift(); // Keep max 20 history states
      return updated;
    });
  }, [items]);

  // Handle new files added
  const handleFilesAdded = (newFiles: PDFItem[], duplicatesDetected: number) => {
    if (newFiles.length === 0) return;

    pushHistory();

    // Mark duplicates
    const existingFileSignatures = new Set(items.map((i) => `${i.name}-${i.size}`));
    let dupCount = duplicatesDetected;

    const processedFiles = newFiles.map((file) => {
      const sig = `${file.name}-${file.size}`;
      if (existingFileSignatures.has(sig)) {
        dupCount++;
        return { ...file, isDuplicate: true };
      }
      return file;
    });

    setItems((prev) => [...prev, ...processedFiles]);

    // Show feedback toast
    if (dupCount > 0) {
      addToast(
        'warning',
        'Duplicate Files Detected',
        `Added ${newFiles.length} file(s). ${dupCount} duplicate file(s) flagged.`
      );
    } else {
      addToast(
        'success',
        'PDF Files Added',
        `Successfully added ${newFiles.length} PDF file(s).`
      );
    }
  };

  // Handle reorder
  const handleReorder = (newItems: PDFItem[]) => {
    pushHistory();
    setSortMode('manual');
    setItems(newItems);
  };

  // Remove individual file
  const handleRemove = (id: string) => {
    pushHistory();
    const target = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (target) {
      addToast('info', 'File Removed', `Removed "${target.name}" from merge list.`);
    }
  };

  // Update page range for a file
  const handleUpdatePageRange = (id: string, newRange: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, pageRange: newRange } : i))
    );
  };

  // Sorting Handler
  const handleSortChange = (mode: SortMode) => {
    setSortMode(mode);
    if (mode === 'manual' || items.length < 2) return;

    pushHistory();
    const sorted = [...items];

    switch (mode) {
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'size-asc':
        sorted.sort((a, b) => a.size - b.size);
        break;
      case 'size-desc':
        sorted.sort((a, b) => b.size - a.size);
        break;
      case 'pages-asc':
        sorted.sort((a, b) => a.pageCount - b.pageCount);
        break;
      case 'pages-desc':
        sorted.sort((a, b) => b.pageCount - a.pageCount);
        break;
      case 'date-asc':
        sorted.sort((a, b) => a.addedAt - b.addedAt);
        break;
      case 'date-desc':
        sorted.sort((a, b) => b.addedAt - a.addedAt);
        break;
    }

    setItems(sorted);
    addToast('info', 'List Sorted', `Files sorted by selected order.`);
  };

  // Quick action: Reverse
  const handleReverse = () => {
    if (items.length < 2) return;
    pushHistory();
    setSortMode('manual');
    setItems((prev) => [...prev].reverse());
    addToast('info', 'Order Reversed', 'File order has been reversed.');
  };

  // Quick action: Shuffle
  const handleShuffle = () => {
    if (items.length < 2) return;
    pushHistory();
    setSortMode('manual');
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    addToast('info', 'Order Shuffled', 'File order randomized.');
  };

  // Quick action: Deduplicate
  const handleDeduplicate = () => {
    const seen = new Set<string>();
    const unique: PDFItem[] = [];
    let removedCount = 0;

    for (const item of items) {
      const sig = `${item.name}-${item.size}`;
      if (seen.has(sig)) {
        removedCount++;
      } else {
        seen.add(sig);
        unique.push({ ...item, isDuplicate: false });
      }
    }

    if (removedCount > 0) {
      pushHistory();
      setItems(unique);
      addToast('success', 'Duplicates Cleared', `Removed ${removedCount} duplicate file(s).`);
    } else {
      addToast('info', 'No Duplicates Found', 'All files in the list are unique.');
    }
  };

  // Clear all files
  const handleClearAll = () => {
    if (items.length === 0) return;
    pushHistory();
    setItems([]);
    addToast('info', 'Cleared All', 'All files removed from merge list.');
  };

  // Undo last action
  const handleUndo = () => {
    if (history.length === 0) return;
    const previousState = history[history.length - 1];
    setHistory((prev) => prev.slice(0, prev.length - 1));
    setItems(previousState);
    addToast('info', 'Action Undone', 'Restored previous file list state.');
  };

  // Core Merge Execution
  const handleMerge = async () => {
    if (items.length === 0) {
      addToast('error', 'No Files Selected', 'Please upload at least one PDF file to merge.');
      return;
    }

    // Check for encrypted files warning
    const encryptedFiles = items.filter((i) => i.isEncrypted);
    if (encryptedFiles.length > 0) {
      addToast(
        'warning',
        'Protected Files Detected',
        `${encryptedFiles.length} file(s) are encrypted or password protected. Merge attempt will proceed.`
      );
    }

    setIsMerging(true);
    setMergeProgress(0);
    setMergeStatusText('Preparing PDF document engines...');

    try {
      const mergedBytes = await mergePDFs(items, (progressPercent, statusText) => {
        setMergeProgress(progressPercent);
        setMergeStatusText(statusText);
      });

      // Trigger automatic browser download
      const blob = new Blob([mergedBytes], { type: 'application/pdf' });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const finalFilename = sanitizeFilename(outputFilename);

      link.href = downloadUrl;
      link.download = finalFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      // Trigger celebrate confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      addToast(
        'success',
        'PDF Download Ready!',
        `Successfully downloaded "${finalFilename}".`
      );
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Failed to merge PDF files.';
      addToast('error', 'Merge Failed', errMsg);
    } finally {
      setTimeout(() => {
        setIsMerging(false);
      }, 800);
    }
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+O or Cmd+O
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        hiddenFileInputRef.current?.click();
      }
      // Ctrl+Enter or Cmd+Enter
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleMerge();
      }
      // Ctrl+Z
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      }
      // Escape
      else if (e.key === 'Escape') {
        setIsShortcutsOpen(false);
        setPreviewItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items, history, outputFilename]);

  // Aggregate Stats
  const totalPages = items.reduce((acc, curr) => acc + (curr.pageCount || 0), 0);
  const totalSize = items.reduce((acc, curr) => acc + curr.size, 0);

  return (
    <div className={darkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}>
      {/* Hidden file input for shortcut Ctrl+O */}
      <input
        ref={hiddenFileInputRef}
        type="file"
        multiple
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={async (e) => {
          if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files) as File[];
            const pdfFiles = files.filter(
              (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
            );
            const newItems: PDFItem[] = [];
            for (const file of pdfFiles) {
              newItems.push({
                id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                file,
                name: file.name,
                size: file.size,
                pageCount: 1,
                isEncrypted: false,
                pageRange: 'all',
                addedAt: Date.now(),
              });
            }
            handleFilesAdded(newItems, 0);
            e.target.value = '';
          }
        }}
      />

      <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
        {/* Navigation Header */}
        <Header
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          fileCount={items.length}
        />

        {/* Main Content Dashboard */}
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
          {/* Hero Section */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
              Merge PDF Files Online for Free
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Combine unlimited PDF documents into a single high-quality PDF. <br className="hidden sm:inline" />
              100% private, browser-based, with instant local processing.
            </p>
          </div>

          {/* Drag & Drop Upload Zone */}
          <Dropzone onFilesAdded={handleFilesAdded} isLoading={isMerging} />

          {/* Interactive File Management Area */}
          {items.length > 0 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              {/* File List */}
              <FileList
                items={items}
                onReorder={handleReorder}
                onRemove={handleRemove}
                onUpdatePageRange={handleUpdatePageRange}
                onPreview={(item) => setPreviewItem(item)}
              />

              {/* Merge Controls & Output Settings */}
              <MergeControls
                outputFilename={outputFilename}
                onFilenameChange={setOutputFilename}
                sortMode={sortMode}
                onSortChange={handleSortChange}
                onReverse={handleReverse}
                onShuffle={handleShuffle}
                onDeduplicate={handleDeduplicate}
                onClearAll={handleClearAll}
                onUndo={handleUndo}
                canUndo={history.length > 0}
                onMerge={handleMerge}
                totalFiles={items.length}
                totalPages={totalPages}
                totalSize={totalSize}
                isMerging={isMerging}
              />
            </div>
          )}

          {/* SEO rich Info & FAQ Section */}
          <FeaturesSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modal Overlays & Toasts */}
        <ProgressOverlay
          isOpen={isMerging}
          progressPercent={mergeProgress}
          statusText={mergeStatusText}
        />

        <PreviewModal
          item={previewItem}
          onClose={() => setPreviewItem(null)}
        />

        <ShortcutsModal
          isOpen={isShortcutsOpen}
          onClose={() => setIsShortcutsOpen(false)}
        />

        <ToastContainer
          toasts={toasts}
          onDismiss={dismissToast}
        />
      </div>
    </div>
  );
}
