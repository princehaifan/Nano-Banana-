import React from 'react';
import { GeneratedContent } from '../types';
import { Icon } from './Icon';
import { Loader } from './Loader';

interface ResultDisplayProps {
  isLoading: boolean;
  content: GeneratedContent | null;
  error: string | null;
}

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Loader size={12} />
        <h3 className="text-2xl font-semibold text-brand-text-primary mt-6">Nano Banana is thinking...</h3>
        <p className="text-brand-text-secondary mt-2">Your creative transformation is being generated. This might take a moment.</p>
    </div>
);

const PlaceholderState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Icon name="generate" className="w-20 h-20 text-brand-border" />
        <h3 className="text-2xl font-semibold text-brand-text-primary mt-6">Your Creation Will Appear Here</h3>
        <p className="text-brand-text-secondary mt-2">Upload an image and select a prompt to begin.</p>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, content, error }) => {
  const handleDownload = () => {
    if (!content?.imageUrl) return;
    const link = document.createElement('a');
    link.href = content.imageUrl;
    link.download = 'nano-banana-creation.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full h-full bg-brand-surface border border-brand-border rounded-lg flex items-center justify-center overflow-hidden">
      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <div className="text-center text-red-400 p-8">
            <h3 className="text-2xl font-semibold mb-2">An Error Occurred</h3>
            <p className="text-red-300">{error}</p>
        </div>
      ) : content?.imageUrl ? (
        <div className="w-full h-full p-4 flex flex-col items-center">
            <div className="w-full h-full flex-grow relative mb-4">
                <img src={content.imageUrl} alt="Generated result" className="object-contain w-full h-full" />
            </div>
            <div className="w-full flex flex-col items-center gap-4 mt-2">
                {content.text && <p className="text-brand-text-secondary text-center p-2 bg-gray-900 rounded-md">{content.text}</p>}
                <button
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-500 text-brand-text-primary font-semibold py-2 px-4 rounded-lg transition-all duration-200"
                    aria-label="Download generated image"
                >
                    <Icon name="download" className="w-5 h-5" />
                    <span>Download Image</span>
                </button>
            </div>
        </div>
      ) : (
        <PlaceholderState />
      )}
    </div>
  );
};
