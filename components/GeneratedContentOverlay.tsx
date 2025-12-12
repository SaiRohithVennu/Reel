import React from 'react';
import { AIContentType, GeneratedMedia, CharacterPortrait } from '../types';
import { X, Share, Download } from 'lucide-react';

interface OverlayProps {
  media: GeneratedMedia | null;
  portraits: CharacterPortrait[] | null;
  onClose: () => void;
}

const GeneratedContentOverlay: React.FC<OverlayProps> = ({
  media,
  portraits,
  onClose,
}) => {
  if (!media && !portraits) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden relative flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h3 className="font-semibold text-gray-800">
             {media?.type === AIContentType.SUMMARY && 'Page Summary'}
             {media?.type === AIContentType.IMAGE && 'Generated Illustration'}
             {media?.type === AIContentType.VIDEO && 'Cinematic Scene'}
             {portraits && 'Character Portraits'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {media?.type === AIContentType.SUMMARY && (
            <div className="prose prose-stone">
              <p className="text-lg leading-relaxed text-gray-700 italic">
                "{media.content}"
              </p>
            </div>
          )}

          {media?.type === AIContentType.IMAGE && (
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden shadow-lg bg-gray-50">
                <img
                  src={media.content}
                  alt="Generated Scene"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="text-sm text-center text-gray-400">Generated with Gemini 3 Pro</p>
            </div>
          )}

          {media?.type === AIContentType.VIDEO && (
            <div className="space-y-4">
               <div className="rounded-xl overflow-hidden shadow-lg bg-black aspect-video flex items-center justify-center">
                  <video 
                    src={media.content} 
                    controls 
                    autoPlay 
                    loop 
                    playsInline
                    className="w-full h-full"
                    onError={(e) => console.error("Video playback error:", e)}
                  />
               </div>
               <p className="text-sm text-center text-gray-400">Generated with Veo</p>
            </div>
          )}

          {portraits && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {portraits.map((char, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-4 flex flex-col items-center space-y-3 shadow-sm border border-gray-100">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-200">
                    <img 
                        src={char.imageUrl} 
                        alt={char.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="font-bold text-gray-800 font-serif text-lg">{char.name}</span>
                </div>
              ))}
              {portraits.length === 0 && (
                  <p className="text-center text-gray-500 col-span-2">No characters identified on this page.</p>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {(media?.type === AIContentType.IMAGE || media?.type === AIContentType.VIDEO) && (
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end space-x-2">
                <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50">
                    <Download size={16} />
                    <span>Save</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm">
                    <Share size={16} />
                    <span>Share</span>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedContentOverlay;