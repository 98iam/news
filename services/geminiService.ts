
import { GoogleGenAI, Type } from "@google/genai";

export async function fetchGkContent(): Promise<Omit<import('../types').GkArticle, 'id' | 'imageUrl'>[]> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Generate a list of 10 interesting and diverse general knowledge facts.
    For each fact, provide:
    1. A short, catchy title.
    2. A one-sentence summary.
    3. A more detailed explanation (2-3 paragraphs).
    4. A descriptive prompt for an AI image generator to create a relevant, visually appealing image.

    Return the result as a JSON array.
  `;

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description: "A short, catchy title for the fact.",
        },
        summary: {
          type: Type.STRING,
          description: "A one-sentence summary of the fact.",
        },
        details: {
          type: Type.STRING,
          description: "A detailed explanation of the fact, 2-3 paragraphs long.",
        },
        imagePrompt: {
          type: Type.STRING,
          description: "A descriptive prompt for an AI image generator.",
        },
      },
      required: ["title", "summary", "details", "imagePrompt"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const articles = JSON.parse(jsonText);
    return articles;
  } catch (error) {
    console.error("Error fetching GK content from Gemini API:", error);
    throw new Error("Failed to parse content from Gemini API.");
  }
}
