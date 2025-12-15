import { GoogleGenAI } from "@google/genai";
import { PROMPT_FOR_GEMINI } from "./constants";

const schema = {
  type: "array",
  results: {
    type: "object",
    properties: {
      title: "string",
    },
    required: ["title"],
  },
};

export const geminiAI = async (searchInput) => {
  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: PROMPT_FOR_GEMINI + searchInput,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: schema,
    },
  });
  return JSON.parse(response.text);
};
