import React from 'react';
import { Download, Share2, Maximize2 } from 'lucide-react';

interface GeneratedImageProps {
  src: string;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ src }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `fitcheck-tryon-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full h-full flex flex-col animate-fadeIn">
      <div className="relative flex-1 bg-slate-900 overflow-hidden flex items-center justify-center group">
        <img
          src={src}
          alt="Virtual Try-On Result"
          className="max-w-full max-h-[70vh] object-contain shadow-2xl"
        />
        
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
            <button 
                onClick={handleDownload}
                className="flex flex-col items-center gap-2 text-white hover:scale-110 transition-transform"
            >
                <div className="p-3 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-md">
                    <Download size={24} />
                </div>
                <span className="text-xs font-medium drop-shadow-md">Download</span>
            </button>
             {/* Share button (mock) */}
             <button 
                className="flex flex-col items-center gap-2 text-white hover:scale-110 transition-transform"
                onClick={() => alert("Sharing functionality would go here!")}
            >
                <div className="p-3 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-md">
                    <Share2 size={24} />
                </div>
                <span className="text-xs font-medium drop-shadow-md">Share</span>
            </button>
        </div>
      </div>
      
      <div className="bg-slate-800 p-4 border-t border-slate-700 flex justify-between items-center">
        <div>
            <p className="text-sm font-medium text-white">Generated with Gemini 2.5</p>
            <p className="text-xs text-slate-400">AI generated images may have artifacts.</p>
        </div>
        <button 
            onClick={handleDownload}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-900/20"
        >
            <Download size={16} /> Save Image
        </button>
      </div>
    </div>
  );
};
