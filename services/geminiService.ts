import { GoogleGenAI } from "@google/genai";

// Initialize the client.
// Note: In a real environment, ensure process.env.API_KEY is set.
// For this demo, we assume the environment variable is injected.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTrainingPlan = async (
  age: number,
  position: string,
  focusArea: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Create a short, personalized football training session (bullet points) for a ${age} year old player playing as ${position}. Focus area: ${focusArea}.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Nije moguće generirati plan u ovom trenutku.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Došlo je do greške pri komunikaciji s AI trenerom.";
  }
};
