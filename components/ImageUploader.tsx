import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Camera } from 'lucide-react';
import { UploadedImage } from '../types';
import { fileToBase64, readFileToDataUrl } from '../utils/fileUtils';

interface ImageUploaderProps {
  label: string;
  image: UploadedImage | null;
  onImageChange: (image: UploadedImage | null) => void;
  placeholderIcon: React.ReactNode;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  image,
  onImageChange,
  placeholderIcon,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (JPEG, PNG, etc).');
      return;
    }

    try {
      const previewUrl = await readFileToDataUrl(file);
      const base64 = await fileToBase64(file);
      onImageChange({ file, previewUrl, base64 });
    } catch (error) {
      console.error('Error processing file:', error);
      alert('Failed to process image. Please try another file.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <div
        onClick={() => !image && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/3] lg:aspect-[3/2] xl:aspect-[16/10] 
          rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden group
          ${image ? 'border-indigo-500/50 bg-slate-800' : 'hover:bg-slate-800/80'}
          ${isDragging ? 'border-indigo-400 bg-slate-800/80 scale-[1.01]' : 'border-slate-700 bg-slate-800/30'}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {image ? (
          <>
            <img
              src={image.previewUrl}
              alt="Uploaded"
              className="w-full h-full object-contain p-2"
            />
            <div className="absolute top-2 right-2 flex gap-2">
                 <button
                onClick={clearImage}
                className="p-1.5 bg-black/60 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-colors"
                title="Remove image"
              >
                <X size={16} />
              </button>
            </div>
           
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
                <span className="text-xs text-white/90 truncate max-w-[80%] font-medium">
                    {image.file.name}
                </span>
                <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">
                    Ready
                </span>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className={`
              p-4 rounded-full mb-4 transition-transform duration-300
              ${isDragging ? 'bg-indigo-500/20 scale-110' : 'bg-slate-700/50 group-hover:scale-105'}
            `}>
              {placeholderIcon}
            </div>
            
            <p className="text-slate-300 font-medium mb-1">{label}</p>
            <p className="text-slate-500 text-sm mb-4">Click to browse or drag & drop</p>
            
            <div className="flex gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors text-xs font-medium text-slate-300">
                    <Upload size={14} /> Upload
                </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
