import React from 'react';
import { BookOpen, Sparkles, Video, Users } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-stone-50 text-gray-900 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900 animate-in fade-in duration-700">
      
      {/* Navigation */}
      <nav className="w-full px-6 md:px-8 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <BookOpen className="text-gray-900" size={24} />
          <span className="text-xl font-bold font-serif tracking-tight">ReelBook</span>
        </div>
        <button 
            onClick={onEnter}
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          Enter Library
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-6xl mx-auto w-full mt-8 mb-20">
        <div className="mb-8 inline-flex items-center px-3 py-1 rounded-full border border-gray-200 bg-white shadow-sm">
          <Sparkles size={14} className="text-indigo-600 mr-2" />
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Powered by Google Gemini & Veo</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-gray-900 tracking-tight mb-8 leading-[1.1]">
          Read. Imagine. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Experience.
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          ReelBook transforms static ebooks into living worlds. 
          Generate illustrations, cinematic videos, and character portraits 
          instantly as you read.
        </p>

        <button 
          onClick={onEnter}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-gray-900 rounded-full hover:bg-gray-800 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
        >
          Enter Library
          <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </button>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-24 text-left w-full">
          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 text-indigo-600">
              <Sparkles size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">Instant Visualization</h3>
            <p className="text-gray-500 leading-relaxed">
              Turn any paragraph into a stunning, high-fidelity illustration with a single click using Gemini 3 Pro.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
              <Video size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">Cinematic Video</h3>
            <p className="text-gray-500 leading-relaxed">
              Watch your story unfold. Generate 720p cinematic scenes contextually aware of the plot using Veo.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">Character Casting</h3>
            <p className="text-gray-500 leading-relaxed">
              Never forget a face. Automatically identify and visualize characters based on their descriptions.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-gray-200 text-center">
         <div className="flex items-center justify-center space-x-2 text-gray-400 mb-2">
            <BookOpen size={16} />
            <span className="text-sm font-semibold tracking-wider uppercase">ReelBook</span>
         </div>
        <p className="text-gray-400 text-xs">© 2025 ReelBook. Redefining the digital reading experience.</p>
      </footer>
    </div>
  );
};

export default LandingPage;