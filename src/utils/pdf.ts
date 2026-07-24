import { PDFDocument } from 'pdf-lib';
import { parsePageRange } from './formatters';

export interface PDFMetadataResult {
  pageCount: number;
  isEncrypted: boolean;
  error?: string;
}

/**
 * Inspects a PDF ArrayBuffer to get page count and check for encryption/password
 */
export async function inspectPDF(file: File): Promise<PDFMetadataResult> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    try {
      // Try standard load
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      return {
        pageCount: pdfDoc.getPageCount(),
        isEncrypted: false,
      };
    } catch (loadErr: unknown) {
      const errMessage = String(loadErr).toLowerCase();
      // Check if it failed because it's encrypted or password protected
      if (errMessage.includes('encrypt') || errMessage.includes('password') || errMessage.includes('protected')) {
        // Try loading with ignoreEncryption to count pages if possible
        try {
          const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
          return {
            pageCount: pdfDoc.getPageCount(),
            isEncrypted: true,
          };
        } catch {
          return {
            pageCount: 0,
            isEncrypted: true,
            error: 'File is password-protected or strongly encrypted.',
          };
        }
      }

      // Other invalid PDF error
      return {
        pageCount: 0,
        isEncrypted: false,
        error: 'Invalid or corrupt PDF file format.',
      };
    }
  } catch (err: unknown) {
    return {
      pageCount: 0,
      isEncrypted: false,
      error: err instanceof Error ? err.message : 'Failed to read PDF file',
    };
  }
}

/**
 * Merges multiple PDF files into a single Uint8Array using pdf-lib
 */
export async function mergePDFs(
  items: Array<{ file: File; pageRange: string; pageCount: number; name: string }>,
  onProgress?: (progressPercent: number, statusText: string) => void
): Promise<Uint8Array> {
  if (items.length === 0) {
    throw new Error('No PDF files provided to merge.');
  }

  onProgress?.(5, 'Initializing PDF document...');
  const mergedPdf = await PDFDocument.create();

  // Set document title/producer metadata
  mergedPdf.setTitle('Merged Document');
  mergedPdf.setProducer('PDF Merge Tool (100% Client-Side)');
  mergedPdf.setCreator('PDF Merge Tool');

  const totalFiles = items.length;

  for (let i = 0; i < totalFiles; i++) {
    const item = items[i];
    const fileNum = i + 1;
    const progressBase = Math.round((i / totalFiles) * 85) + 5;

    onProgress?.(
      progressBase,
      `Processing file ${fileNum} of ${totalFiles}: ${item.name}`
    );

    const arrayBuffer = await item.file.arrayBuffer();

    let srcPdfDoc: PDFDocument;
    try {
      srcPdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
    } catch (err: unknown) {
      throw new Error(`Failed to load "${item.name}". The file might be encrypted with a password or damaged.`);
    }

    const maxPages = srcPdfDoc.getPageCount();
    
    // Determine which page indices to copy
    const targetIndices = parsePageRange(item.pageRange, maxPages);
    let pageIndicesToCopy: number[] = [];

    if (targetIndices && targetIndices.length > 0) {
      pageIndicesToCopy = targetIndices;
    } else {
      // Default: copy all pages
      pageIndicesToCopy = Array.from({ length: maxPages }, (_, idx) => idx);
    }

    if (pageIndicesToCopy.length > 0) {
      const copiedPages = await mergedPdf.copyPages(srcPdfDoc, pageIndicesToCopy);
      for (const page of copiedPages) {
        mergedPdf.addPage(page);
      }
    }
  }

  onProgress?.(92, 'Finalizing document structure and compiling...');

  // Save the merged PDF with object stream compression
  const mergedBytes = await mergedPdf.save({ useObjectStreams: true });

  onProgress?.(100, 'Merge complete!');
  return mergedBytes;
}
