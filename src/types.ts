export interface PDFItem {
  id: string;
  file: File;
  name: string;
  size: number;
  pageCount: number;
  isEncrypted: boolean;
  pageRange: string; // e.g., "all" or "1-3, 5, 7-10"
  isDuplicate?: boolean;
  addedAt: number;
  previewUrl?: string;
  error?: string;
}

export type SortMode = 'manual' | 'name-asc' | 'name-desc' | 'size-asc' | 'size-desc' | 'pages-asc' | 'pages-desc' | 'date-asc' | 'date-desc';

export type CompressionLevel = 'none' | 'medium' | 'high';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

export interface MergeStats {
  totalFiles: number;
  totalPages: number;
  totalSize: number;
  processingTimeMs?: number;
}
