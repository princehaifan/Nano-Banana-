
import React from 'react';
import { PromptItem } from '../types';
import { Icon } from './Icon';
import { Loader } from './Loader';

interface PromptSelectorProps {
  prompts: PromptItem[];
  selectedPrompt: string | null;
  onSelectPrompt: (prompt: string) => void;
  onGenerateMore: () => void;
  isGenerating: boolean;
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const PromptSelector: React.FC<PromptSelectorProps> = ({ 
    prompts, 
    selectedPrompt, 
    onSelectPrompt, 
    onGenerateMore, 
    isGenerating,
    categories,
    selectedCategory,
    onSelectCategory
}) => {
  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold text-brand-text-primary mb-3">2. Choose a Prompt</h2>
      
      <div className="mb-4 -mx-2 px-2 pb-2 overflow-x-auto">
        <div className="flex space-x-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-brand-accent text-white'
                  : 'bg-brand-border text-brand-text-secondary hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="max-h-80 overflow-y-auto pr-2 bg-brand-surface rounded-lg border border-brand-border">
        {prompts.length > 0 ? prompts.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectPrompt(item.prompt)}
            className={`p-3 m-2 rounded-md cursor-pointer transition-all duration-200 ${
              selectedPrompt === item.prompt
                ? 'bg-brand-accent text-white shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600 text-brand-text-secondary'
            }`}
          >
            <h3 className="font-semibold">{item.title}</h3>
            {selectedPrompt === item.prompt && <p className="text-sm mt-1">{item.prompt}</p>}
          </div>
        )) : (
            <div className="p-8 text-center text-brand-text-secondary">
                <p>No prompts in this category.</p>
            </div>
        )}
      </div>
      <button
        onClick={onGenerateMore}
        disabled={isGenerating}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-500 text-brand-text-primary font-semibold py-2 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
            <>
                <Loader size={5} />
                <span>Generating...</span>
            </>
        ) : (
            <>
                <Icon name="sparkles" className="w-5 h-5" />
                <span>Create More Prompts</span>
            </>
        )}
      </button>
    </div>
  );
};
