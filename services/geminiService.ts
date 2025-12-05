import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

// Initialize the Gemini API client
// Ideally, this should be in a context or hook if we need to handle API key updates, 
// but for this demo, we assume the environment variable is set or we handle the missing key gracefully.
const apiKey = process.env.API_KEY || ''; 

// We create a singleton instance if the key exists, otherwise we handle it in the calls
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateCuratorResponse = async (
  userMessage: string,
  contextDescription: string
): Promise<string> => {
  if (!ai) {
    return "I'm sorry, but I cannot connect to the knowledge base right now (API Key missing).";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the prompt with context about the current room
    const fullPrompt = `
      Context: The user is currently looking at: ${contextDescription}.
      User Question: ${userMessage}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 150, // Keep it relatively short for a chat UI
      },
    });

    return response.text || "I apologize, I'm having trouble interpreting that artwork at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I seem to be having trouble connecting to the gallery network. Please try again.";
  }
};
