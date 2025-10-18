import React, { useState, useCallback } from 'react';
import { generateImage } from '../services/geminiService';
import { SparklesIcon, LoadingSpinnerIcon, DownloadIcon, ChevronDownIcon } from './icons';

type AspectRatio = '1:1' | '16:9' | '9:16';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    if (isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generateImage(prompt, aspectRatio);
      setImageUrl(url);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, aspectRatio]);

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `${prompt.replace(/\s+/g, '_').slice(0, 30) || 'generated-image'}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-secondary p-8 rounded-lg shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-text-primary text-center">Describe the image you want to create</h2>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A cute cat wearing a wizard hat, photorealistic"
            className="flex-grow bg-primary/50 text-text-primary px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-accent w-full"
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleGenerateImage();
              }
            }}
          />
          <div className="relative">
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="bg-primary/50 text-text-primary px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-accent appearance-none w-full sm:w-auto pr-10"
              disabled={isLoading}
            >
              <option value="1:1">Square (1:1)</option>
              <option value="16:9">Landscape (16:9)</option>
              <option value="9:16">Portrait (9:16)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-secondary">
              <ChevronDownIcon className="h-5 w-5" />
            </div>
          </div>
          <button
            onClick={handleGenerateImage}
            disabled={isLoading || !prompt.trim()}
            className="bg-accent text-white font-bold py-3 px-6 rounded-md hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center gap-2 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <LoadingSpinnerIcon className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5" />
                Generate
              </>
            )}
          </button>
        </div>

        {error && <p className="text-red-500 text-center mb-4 bg-red-500/10 p-3 rounded-md">{error}</p>}

        <div className="mt-8 bg-primary/30 aspect-square rounded-lg flex items-center justify-center p-2">
          {isLoading ? (
            <div className="text-center text-text-secondary">
              <LoadingSpinnerIcon className="w-12 h-12 animate-spin mx-auto mb-4" />
              <p>Creating your masterpiece... this may take a moment.</p>
            </div>
          ) : imageUrl ? (
            <div className="relative group w-full h-full">
                <img src={imageUrl} alt={prompt} className="rounded-lg object-contain w-full h-full" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                    <button
                        onClick={handleDownload}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-black p-3 rounded-full shadow-lg hover:scale-110 transform"
                        aria-label="Download image"
                    >
                        <DownloadIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
          ) : (
            <div className="text-center text-text-secondary px-4">
              <SparklesIcon className="w-16 h-16 mx-auto text-accent/50 mb-4" />
              <p className="text-lg">Your generated image will appear here.</p>
              <p className="text-sm">Enter a description above and click "Generate" to start.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;