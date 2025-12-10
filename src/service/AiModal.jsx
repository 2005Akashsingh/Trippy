import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
// The new SDK takes an object with apiKey
const ai = new GoogleGenAI({ apiKey });

export const chatSession = {
  sendMessage: async (prompt) => {
    try {
      // Direct call via ai.models.generateContent
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash", // or "gemini-2.0-flash"
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json", // Tells the model NOT to include markdown
        },
      });

      // The response structure is different: result.text
      return response.text;
    } catch (error) {
      console.error("AI Modal Error:", error);
      throw error;
    }
  },
};
