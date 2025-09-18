
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptSelector } from './components/PromptSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { Icon } from './components/Icon';
import { Loader } from './components/Loader';
import { INITIAL_PROMPTS, PROMPT_CATEGORIES } from './constants';
import { PromptItem, GeneratedContent } from './types';
import { editImageWithPrompt, generateMorePrompts } from './services/geminiService';

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });

export default function App() {
  const [prompts, setPrompts] = useState<PromptItem[]>(INITIAL_PROMPTS);
  const [categories] = useState<string[]>(['All', ...PROMPT_CATEGORIES]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isGeneratingPrompts, setIsGeneratingPrompts] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedFile(file);
    setGeneratedContent(null);
    setError(null);
  };

  const handlePromptSelect = (prompt: string) => {
    setSelectedPrompt(prompt);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSelectedPrompt(null); // Reset selection when category changes for better UX
  };

  const handleGeneratePrompts = useCallback(async () => {
    setIsGeneratingPrompts(true);
    setError(null);
    try {
      const newPrompts = await generateMorePrompts(prompts);
      setPrompts(prev => [...prev, ...newPrompts]);
    } catch (err) {
      setError('Could not generate new prompts. Please try again.');
    } finally {
      setIsGeneratingPrompts(false);
    }
  }, [prompts]);

  const handleSubmit = async () => {
    if (!uploadedFile || !selectedPrompt) {
      setError("Please upload an image and select a prompt.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const base64Image = await fileToBase64(uploadedFile);
      const result = await editImageWithPrompt(base64Image, uploadedFile.type, selectedPrompt);
      setGeneratedContent(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate image. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const isSubmitDisabled = !uploadedFile || !selectedPrompt || isGenerating;

  const filteredPrompts = selectedCategory === 'All' 
    ? prompts 
    : prompts.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text-primary font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <Header />
        
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8 p-6 bg-brand-surface/50 border border-brand-border rounded-lg">
            <ImageUploader onImageUpload={handleImageUpload} />
            <PromptSelector
              prompts={filteredPrompts}
              selectedPrompt={selectedPrompt}
              onSelectPrompt={handlePromptSelect}
              onGenerateMore={handleGeneratePrompts}
              isGenerating={isGeneratingPrompts}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategorySelect}
            />
            <button
              onClick={handleSubmit}
              disabled={isSubmitDisabled}
              className="w-full flex items-center justify-center gap-3 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
            >
              {isGenerating ? (
                  <>
                    <Loader size={6} />
                    <span>Generating...</span>
                  </>
              ) : (
                <>
                    <Icon name="sparkles" className="w-6 h-6" />
                    <span>Apply Prompt & Generate</span>
                </>
              )}
            </button>
          </div>
          <div className="min-h-[500px] lg:min-h-0">
            <ResultDisplay isLoading={isGenerating} content={generatedContent} error={error} />
          </div>
        </main>
      </div>
    </div>
  );
}
