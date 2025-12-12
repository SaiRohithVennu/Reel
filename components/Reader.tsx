import React from 'react';
import { Book } from '../types';

interface ReaderProps {
  book: Book;
  currentPage: number;
  onNextPage: () => void;
  onPrevPage: () => void;
}

const Reader: React.FC<ReaderProps> = ({
  book,
  currentPage,
  onNextPage,
  onPrevPage,
}) => {
  const content = book.pages[currentPage];
  const paragraphs = content.split('\n\n');
  const totalPages = book.pages.length;

  return (
    <div className="w-full max-w-3xl mx-auto px-8 md:px-12 pb-24 book-page-transition">
      <header className="text-center mb-12 mt-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
          {book.author}
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">
          {book.title}
        </h2>
        <p className="text-sm text-gray-500 font-medium">
          Chapter {currentPage + 1}
        </p>
      </header>

      <article className="prose prose-lg prose-stone mx-auto">
        {paragraphs.map((para, idx) => (
          <p
            key={idx}
            className="mb-6 font-serif text-gray-800 leading-relaxed text-lg md:text-xl text-justify"
          >
            {para}
          </p>
        ))}
      </article>

      <footer className="mt-20 border-t border-gray-100 pt-8 flex items-center justify-between text-sm font-medium text-gray-500">
        <button
          onClick={onPrevPage}
          disabled={currentPage === 0}
          className={`
            flex items-center px-4 py-2 rounded-lg transition-colors
            ${currentPage === 0 ? 'opacity-0 cursor-default' : 'hover:bg-gray-100 hover:text-gray-900'}
          `}
        >
          ← Previous
        </button>

        <span className="font-variant-numeric tabular-nums">
          Page {currentPage + 1} of {totalPages}
        </span>

        <button
          onClick={onNextPage}
          disabled={currentPage === totalPages - 1}
          className={`
            flex items-center px-4 py-2 rounded-lg transition-colors
            ${currentPage === totalPages - 1 ? 'opacity-0 cursor-default' : 'hover:bg-gray-100 hover:text-gray-900'}
          `}
        >
          Next →
        </button>
      </footer>
    </div>
  );
};

export default Reader;
