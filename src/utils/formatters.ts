/**
 * Converts byte count into readable human size (KB, MB, GB)
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Parses user input page range like "1-3, 5, 8-10" into zero-indexed page numbers array.
 * If rangeString is empty or "all", returns null (meaning include all pages).
 */
export function parsePageRange(rangeString: string, maxPages: number): number[] | null {
  const trimmed = rangeString.trim().toLowerCase();
  if (!trimmed || trimmed === 'all') {
    return null; // All pages
  }

  const indices = new Set<number>();
  const parts = trimmed.split(/[,;\s]+/);

  for (const part of parts) {
    if (!part) continue;

    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      let start = parseInt(startStr, 10);
      let end = parseInt(endStr, 10);

      if (isNaN(start) || isNaN(end)) continue;

      start = Math.max(1, Math.min(start, maxPages));
      end = Math.max(1, Math.min(end, maxPages));

      const step = start <= end ? 1 : -1;
      for (let i = start; i !== end + step; i += step) {
        indices.add(i - 1); // convert to 0-based index
      }
    } else {
      const page = parseInt(part, 10);
      if (!isNaN(page) && page >= 1 && page <= maxPages) {
        indices.add(page - 1); // convert to 0-based index
      }
    }
  }

  if (indices.size === 0) {
    return null; // Fallback to all if invalid
  }

  return Array.from(indices).sort((a, b) => a - b);
}

/**
 * Sanitizes a filename to ensure .pdf extension
 */
export function sanitizeFilename(filename: string): string {
  let cleaned = filename.trim().replace(/[/\\?%*:|"<>]/g, '_');
  if (!cleaned) {
    cleaned = 'merged_document.pdf';
  }
  if (!cleaned.toLowerCase().endsWith('.pdf')) {
    cleaned += '.pdf';
  }
  return cleaned;
}
