import React, { useState, useEffect } from 'react';
import { Menu, Loader2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Reader from './components/Reader';
import Toolbar from './components/Toolbar';
import GeneratedContentOverlay from './components/GeneratedContentOverlay';
import LandingPage from './components/LandingPage';
import { books as demoBooks } from './data/books';
import { Book, AIContentType, GeneratedMedia, CharacterPortrait } from './types';
import * as GeminiService from './services/gemini';
import * as StorageService from './services/storage';
import * as PdfService from './services/pdf';

const App: React.FC = () => {
  // Navigation State
  const [showLanding, setShowLanding] = useState(true);

  // App State
  const [library, setLibrary] = useState<Book[]>(demoBooks);
  const [currentBook, setCurrentBook] = useState<Book>(demoBooks[0]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  
  // AI State
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingType, setLoadingType] = useState<AIContentType | null>(null);
  const [currentMedia, setCurrentMedia] = useState<GeneratedMedia | null>(null);
  const [currentPortraits, setCurrentPortraits] = useState<CharacterPortrait[] | null>(null);
  const [availableMedia, setAvailableMedia] = useState<Set<AIContentType>>(new Set());

  // Load custom books on mount
  useEffect(() => {
    const loadCustomBooks = async () => {
      const savedBooks = await StorageService.getCustomBooks();
      if (savedBooks.length > 0) {
        setLibrary(prev => [...prev, ...savedBooks]);
      }
    };
    loadCustomBooks();
  }, []);

  // Check storage for available media whenever book or page changes
  useEffect(() => {
    const checkStorage = async () => {
        const available = await StorageService.checkAvailableMedia(currentBook.id, currentPage);
        setAvailableMedia(available);
    };
    checkStorage();
    // Also reset current view
    setCurrentMedia(null);
    setCurrentPortraits(null);
  }, [currentBook.id, currentPage]);

  // Handlers
  const handleSelectBook = (book: Book) => {
    setCurrentBook(book);
    setCurrentPage(0);
    // On mobile, auto-close sidebar
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const handleNextPage = () => {
    if (currentPage < currentBook.pages.length - 1) {
      setCurrentPage(p => p + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookUpload = async (file: File) => {
    setIsProcessingPdf(true);
    try {
      const { title, pages } = await PdfService.processPdf(file);
      
      const newBook: Book = {
        id: `custom_${Date.now()}`,
        title: title || 'Untitled Upload',
        author: 'Unknown Author', // Metadata extraction is hard in JS
        genre: 'Uploaded Document',
        // Use a nice placeholder for uploaded books
        coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=300&h=450&fit=crop',
        pages: pages
      };

      const updatedLibrary = [...library, newBook];
      setLibrary(updatedLibrary);
      
      // Save only custom books to storage (filter out demo books)
      const customBooks = updatedLibrary.filter(b => b.id.startsWith('custom_'));
      await StorageService.saveCustomBooks(customBooks);

      // Select the new book
      handleSelectBook(newBook);
    } catch (error) {
      console.error(error);
      alert('Failed to read the PDF. Please try a standard text-based PDF.');
    } finally {
      setIsProcessingPdf(false);
    }
  };

  const handleAIAction = async (type: AIContentType) => {
    setCurrentMedia(null);
    setCurrentPortraits(null);
    
    // 1. Check if media already exists in storage
    const storedContent = await StorageService.getMedia(currentBook.id, currentPage, type);
    
    if (storedContent) {
        if (type === AIContentType.PORTRAITS) {
            setCurrentPortraits(storedContent as CharacterPortrait[]);
        } else {
            setCurrentMedia({
                type,
                content: storedContent as string,
                loading: false,
                timestamp: Date.now()
            });
        }
        return;
    }

    // 2. If not, generate it
    setIsGenerating(true);
    setLoadingType(type);
    
    const pageText = currentBook.pages[currentPage];

    try {
      if (type === AIContentType.IMAGE) {
        const imageUrl = await GeminiService.generateImage(pageText, currentBook.genre);
        await StorageService.saveMedia(currentBook.id, currentPage, type, imageUrl);
        
        setCurrentMedia({
          type,
          content: imageUrl,
          loading: false,
          timestamp: Date.now()
        });
      } 
      else if (type === AIContentType.SUMMARY) {
        const summary = await GeminiService.generateSummary(pageText);
        await StorageService.saveMedia(currentBook.id, currentPage, type, summary);

        setCurrentMedia({
          type,
          content: summary,
          loading: false,
          timestamp: Date.now()
        });
      }
      else if (type === AIContentType.VIDEO) {
        const videoUrl = await GeminiService.generatePageVideo(pageText, currentBook.genre);
        await StorageService.saveMedia(currentBook.id, currentPage, type, videoUrl);

        setCurrentMedia({
          type,
          content: videoUrl,
          loading: false,
          timestamp: Date.now()
        });
      }
      else if (type === AIContentType.PORTRAITS) {
        // 1. Get characters data
        const characters = await GeminiService.generatePortraits(pageText);
        
        // 2. Generate images for them in parallel
        const portraitPromises = characters.map(async (char) => {
             const img = await GeminiService.generatePortraitImage(char.name, char.description);
             return { name: char.name, imageUrl: img };
        });
        
        const results = await Promise.all(portraitPromises);
        // Filter out failed generations
        const validPortraits = results.filter(p => p.imageUrl !== '');
        
        await StorageService.saveMedia(currentBook.id, currentPage, type, validPortraits);
        setCurrentPortraits(validPortraits);
      }
      
      // Update available media to reflect the new generation
      setAvailableMedia(prev => new Set(prev).add(type));

    } catch (error) {
      console.error("Generation failed", error);
      alert("Something went wrong with the generation. Please try again.");
    } finally {
      setIsGenerating(false);
      setLoadingType(null);
    }
  };

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <div className="flex h-screen w-full bg-stone-50 overflow-hidden animate-in fade-in duration-500">
      {/* Sidebar */}
      <Sidebar 
        books={library}
        currentBookId={currentBook.id}
        onSelectBook={handleSelectBook}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onUploadBook={handleBookUpload}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative transition-all duration-300">
        
        {/* Mobile / Collapsed Toggle */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="absolute top-6 left-6 z-20 p-2 rounded-full bg-white/80 backdrop-blur shadow-sm border border-gray-200 hover:bg-white text-gray-600 transition-all"
          >
            <Menu size={20} />
          </button>
        )}

        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative">
           
           {/* PDF Loading Overlay */}
           {isProcessingPdf && (
             <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <div className="flex flex-col items-center space-y-3">
                   <Loader2 className="animate-spin text-blue-600" size={32} />
                   <p className="text-gray-600 font-medium">Processing eBook...</p>
                </div>
             </div>
           )}

           {/* AI Toolbar */}
           <div className="pt-6 px-4">
              <Toolbar 
                onAction={handleAIAction} 
                isGenerating={isGenerating}
                loadingType={loadingType}
                availableMedia={availableMedia}
              />
           </div>

           {/* Reading View */}
           <Reader 
             book={currentBook}
             currentPage={currentPage}
             onNextPage={handleNextPage}
             onPrevPage={handlePrevPage}
           />
        </div>

        {/* Modal for Generated Content */}
        {(currentMedia || currentPortraits) && (
            <GeneratedContentOverlay 
                media={currentMedia}
                portraits={currentPortraits}
                onClose={() => {
                    setCurrentMedia(null);
                    setCurrentPortraits(null);
                }}
            />
        )}
      </div>
    </div>
  );
};

export default App;