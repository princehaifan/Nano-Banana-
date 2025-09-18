
export interface PromptItem {
  id: number;
  title: string;
  prompt: string;
  category: string;
}

export interface GeneratedContent {
  imageUrl: string | null;
  text: string | null;
}
