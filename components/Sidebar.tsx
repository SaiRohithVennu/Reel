import React, { useRef } from 'react';
import { Book } from '../types';
import { BookOpen, ChevronLeft, Library, Upload, Plus } from 'lucide-react';

interface SidebarProps {
  books: Book[];
  currentBookId: string;
  onSelectBook: (book: Book) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  onUploadBook?: (file: File) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  books,
  currentBookId,
  onSelectBook,
  isOpen,
  toggleSidebar,
  onUploadBook
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onUploadBook) {
      onUploadBook(file);
    }
    // Reset input
    if (event.target) {
      event.target.value = '';
    }
  };

  return (
    <div
      className={`
        bg-gray-50 border-r border-gray-200 h-screen flex flex-col
        transition-all duration-500 ease-in-out relative
        ${isOpen ? 'w-80 opacity-100 translate-x-0' : 'w-0 opacity-0 -translate-x-10'}
      `}
    >
      <div className="p-6 border-b border-gray-200 flex items-center justify-between min-w-[20rem]">
        <div className="flex items-center space-x-2 text-gray-800">
          <Library size={24} />
          <h1 className="text-xl font-bold font-serif tracking-tight">ReelBook</h1>
        </div>
        <button
          onClick={toggleSidebar}
          className="p-1 rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6 min-w-[20rem]">
        <h2 className="px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-6">
          Library
        </h2>
        <div className="space-y-4 px-4">
          {books.map((book) => (
            <button
              key={book.id}
              onClick={() => onSelectBook(book)}
              className={`
                w-full flex items-start space-x-4 p-3 rounded-2xl text-left transition-all group
                ${
                  currentBookId === book.id
                    ? 'bg-white shadow-md ring-1 ring-black/5'
                    : 'hover:bg-gray-100/80 hover:shadow-sm'
                }
              `}
            >
              <img 
                src={book.coverUrl} 
                alt={book.title}
                className="w-24 h-36 rounded-lg shadow-md object-cover flex-shrink-0 border border-gray-200/50 transition-transform group-hover:scale-105 duration-300"
              />
              <div className="flex-1 min-w-0 py-2">
                <p
                  className={`text-base font-bold font-serif leading-tight mb-1 line-clamp-2 ${
                    currentBookId === book.id ? 'text-gray-900' : 'text-gray-700'
                  }`}
                >
                  {book.title}
                </p>
                <p className="text-xs text-gray-500 truncate mb-3">{book.author}</p>
                <div className="flex items-center justify-between">
                   <span className="text-[10px] uppercase tracking-wider text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
                     {book.genre}
                   </span>
                   {currentBookId === book.id && (
                     <BookOpen size={16} className="text-blue-600" />
                   )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200 min-w-[20rem] space-y-4">
         {onUploadBook && (
            <div className="px-2">
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept=".pdf"
                onChange={handleFileChange}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all group"
              >
                 <div className="bg-gray-200 p-1.5 rounded-full group-hover:bg-gray-300 transition-colors">
                    <Plus size={16} />
                 </div>
                 <span className="font-medium text-sm">Upload eBook (PDF)</span>
              </button>
            </div>
         )}

        <p className="text-xs text-center text-gray-400">
          ReelBook v1.0 • Designed by AI
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
