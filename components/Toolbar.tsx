import React from 'react';
import { Image, Video, FileText, Users, Loader2, CheckCircle, Play } from 'lucide-react';
import { AIContentType } from '../types';

interface ToolbarProps {
  onAction: (type: AIContentType) => void;
  isGenerating: boolean;
  loadingType: AIContentType | null;
  availableMedia: Set<AIContentType>;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  onAction, 
  isGenerating, 
  loadingType,
  availableMedia
}) => {
  const Button = ({
    type,
    icon: Icon,
    label,
    activeLabel
  }: {
    type: AIContentType;
    icon: any;
    label: string;
    activeLabel: string;
  }) => {
    const isAvailable = availableMedia.has(type);
    
    return (
      <button
        onClick={() => onAction(type)}
        disabled={isGenerating}
        className={`
          flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all
          disabled:opacity-50 disabled:cursor-not-allowed
          active:scale-95
          ${isAvailable 
            ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' 
            : 'text-gray-700 hover:bg-gray-100'}
        `}
      >
        {isGenerating && loadingType === type ? (
          <Loader2 className="animate-spin" size={16} />
        ) : isAvailable ? (
          type === AIContentType.VIDEO ? <Play size={16} className="fill-current" /> : <CheckCircle size={16} />
        ) : (
          <Icon size={16} className={isAvailable ? "text-indigo-700" : "text-indigo-600"} />
        )}
        <span>{isAvailable ? activeLabel : label}</span>
      </button>
    );
  };

  return (
    <div className="sticky top-6 z-30 flex justify-center w-full mb-8 pointer-events-none">
      <div className="bg-white/90 backdrop-blur-md border border-gray-200/50 shadow-lg rounded-full px-2 py-1 flex space-x-1 pointer-events-auto">
        <Button 
            type={AIContentType.IMAGE} 
            icon={Image} 
            label="Picturize" 
            activeLabel="View Art"
        />
        <div className="w-px h-6 bg-gray-200 my-auto" />
        <Button 
            type={AIContentType.VIDEO} 
            icon={Video} 
            label="Video" 
            activeLabel="Watch Scene"
        />
        <div className="w-px h-6 bg-gray-200 my-auto" />
        <Button 
            type={AIContentType.SUMMARY} 
            icon={FileText} 
            label="Summarize" 
            activeLabel="Read Summary"
        />
        <div className="w-px h-6 bg-gray-200 my-auto" />
        <Button 
            type={AIContentType.PORTRAITS} 
            icon={Users} 
            label="Portraits" 
            activeLabel="View Cast"
        />
      </div>
    </div>
  );
};

export default Toolbar;
