
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { PromptItem, GeneratedContent } from "../types";
import { PROMPT_CATEGORIES } from "../constants";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const editImageWithPrompt = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<GeneratedContent> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let imageUrl: string | null = null;
    let text: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        } else if (part.text) {
          text = part.text;
        }
      }
    }
    
    if (!imageUrl) {
        throw new Error("API did not return an image. It may have been blocked due to safety policies.")
    }

    return { imageUrl, text };
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Failed to edit image with Gemini API.");
  }
};


export const generateMorePrompts = async (existingPrompts: PromptItem[]): Promise<PromptItem[]> => {
    const existingPromptTexts = existingPrompts.map(p => `- ${p.prompt}`).join('\n');
    const categoryList = PROMPT_CATEGORIES.join(', ');

    const prompt = `You are a creative prompt generator for an AI image editor. Based on the following examples, create 5 new, unique, and exciting prompts. Do not repeat the examples. The prompts should be concise and describe a creative transformation of a person's photo. The category for each prompt must be one of the following: ${categoryList}.
  
  Examples:
  ${existingPromptTexts}
  
  Output the new prompts as a JSON array of objects, where each object has a 'title' (a short, catchy name for the prompt), a 'prompt' (the full prompt text), and a 'category' from the provided list.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'A short, catchy name for the prompt.',
              },
              prompt: {
                type: Type.STRING,
                description: 'The full prompt text for the image transformation.',
              },
              category: {
                type: Type.STRING,
                description: `The category for the prompt. Must be one of: ${categoryList}`,
              }
            },
            required: ['title', 'prompt', 'category'],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const newPrompts = JSON.parse(jsonText);
    
    // Assign unique IDs
    const lastId = existingPrompts.length > 0 ? Math.max(...existingPrompts.map(p => p.id)) : 0;
    return newPrompts.map((p: Omit<PromptItem, 'id'>, index: number) => ({
        ...p,
        id: lastId + index + 1
    }));

  } catch (error) {
    console.error("Error generating more prompts:", error);
    throw new Error("Failed to generate new prompts.");
  }
};
