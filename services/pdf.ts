import * as pdfjsLib from 'pdfjs-dist';

// Handle esm.sh behavior where the default export might contain the library
// cast to any to avoid TS errors with .default property checking
const pdf: any = (pdfjsLib as any).default || pdfjsLib;

// Set the worker source for pdfjs
// We use cdnjs for the worker because it serves a standard script file (UMD) 
// that works reliably with the browser's native Worker implementation, 
// preventing 'importScripts' errors associated with ES modules.
if (pdf.GlobalWorkerOptions) {
    pdf.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;
}

export const processPdf = async (file: File): Promise<{ title: string; pages: string[] }> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // getDocument returns a loading task which has a promise property
    // We include cMapUrl to support character mappings for various fonts
    const loadingTask = pdf.getDocument({
      data: arrayBuffer,
      cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
      cMapPacked: true,
    });
    
    const doc = await loadingTask.promise;
    
    let fullText = '';
    
    // Extract text from all pages
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const textContent = await page.getTextContent();
      
      // Join items with a space, but preserve basic flow
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      
      fullText += pageText + '\n\n';
    }

    // Clean up text: remove excessive whitespace
    fullText = fullText.replace(/\s+/g, ' ').replace(/\n\s*\n/g, '\n\n');

    // Split into logical pages (approx 1500 chars or 3-6 paragraphs)
    // We split by multiple newlines or period-space to find sentence/paragraph breaks
    const rawParagraphs = fullText.split(/(?:\. )|(?:\n\n)/).filter(p => p.trim().length > 50);
    
    const pages: string[] = [];
    let currentPage = '';
    
    for (const para of rawParagraphs) {
      // If adding this paragraph exceeds limit (and we have at least some content), push current page
      if ((currentPage.length + para.length) > 1200 && currentPage.length > 500) {
        pages.push(currentPage.trim());
        // Start new page with current paragraph
        currentPage = para + '. '; 
      } else {
        currentPage += para + '. \n\n';
      }
    }
    
    // Push the final page if it has content
    if (currentPage.trim().length > 0) {
      pages.push(currentPage.trim());
    }

    return {
      title: file.name.replace('.pdf', ''),
      pages: pages.length > 0 ? pages : ['No readable text found in this PDF.']
    };
  } catch (error) {
    console.error('PDF processing failed:', error);
    throw new Error('Failed to process PDF file. Please ensure it is a valid, text-based PDF.');
  }
};
