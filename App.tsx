import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { GeneratedImage } from './components/GeneratedImage';
import { LoadingOverlay } from './components/LoadingOverlay';
import { generateTryOn } from './services/geminiService';
import { UploadedImage } from './types';
import { Sparkles, Shirt, User, RefreshCcw, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<UploadedImage | null>(null);
  const [garmentImage, setGarmentImage] = useState<UploadedImage | null>(null);
  const [generatedImageSrc, setGeneratedImageSrc] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!personImage || !garmentImage) {
      setError("Please upload both a person's photo and a clothing item.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedImageSrc(null);

    try {
      const result = await generateTryOn(personImage.base64, garmentImage.base64);
      setGeneratedImageSrc(result);
      // Scroll to result on mobile
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate the try-on image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetAll = () => {
    setPersonImage(null);
    setGarmentImage(null);
    setGeneratedImageSrc(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 selection:bg-indigo-500 selection:text-white pb-20">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column: Inputs */}
          <div className="flex-1 space-y-8">
            <div className="space-y-6">
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-indigo-600 p-2 rounded-lg">
                    <User size={20} className="text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-200">1. The Person</h2>
                </div>
                <ImageUploader
                  label="Upload a photo of yourself"
                  image={personImage}
                  onImageChange={setPersonImage}
                  placeholderIcon={<User size={48} className="text-slate-600 mb-2" />}
                />
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-pink-600 p-2 rounded-lg">
                    <Shirt size={20} className="text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-200">2. The Outfit</h2>
                </div>
                <ImageUploader
                  label="Upload the clothing item"
                  image={garmentImage}
                  onImageChange={setGarmentImage}
                  placeholderIcon={<Shirt size={48} className="text-slate-600 mb-2" />}
                />
              </section>
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-xl flex items-start gap-3 animate-fadeIn">
                <AlertCircle className="shrink-0 mt-0.5" size={20} />
                <p>{error}</p>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !personImage || !garmentImage}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-900/20
                ${
                  isGenerating || !personImage || !garmentImage
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white'
                }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Designing your look...
                </>
              ) : (
                <>
                  <Sparkles size={22} />
                  Try it On
                </>
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div ref={resultRef} className="flex-1 lg:border-l lg:border-slate-800 lg:pl-12 min-h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-400">
                The Result
              </h2>
              {generatedImageSrc && (
                <button
                  onClick={resetAll}
                  className="text-sm flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <RefreshCcw size={14} />
                  Start Over
                </button>
              )}
            </div>

            <div className="flex-1 bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-700 overflow-hidden relative group">
               {generatedImageSrc ? (
                 <GeneratedImage src={generatedImageSrc} />
               ) : (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                    {isGenerating ? (
                      <LoadingOverlay />
                    ) : (
                      <>
                        <div className="bg-slate-800 p-6 rounded-full mb-4 shadow-inner">
                          <Sparkles size={48} className="text-slate-600" />
                        </div>
                        <p className="text-lg font-medium text-slate-400">Ready to visualize?</p>
                        <p className="text-sm max-w-xs mt-2">
                          Upload your photos and hit the button to see the AI magic happen.
                        </p>
                      </>
                    )}
                 </div>
               )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;