
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateVideoMetadata(filename: string, context: string = "") {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a viral TikTok caption and 5 trending hashtags for a video titled: "${filename}". Context: ${context}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            caption: {
              type: Type.STRING,
              description: 'An engaging, short viral caption.'
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Array of 5 relevant hashtags including #fyp.'
            }
          },
          required: ["caption", "hashtags"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Metadata Error:", error);
    return {
      caption: "Check out this amazing video! 🚀",
      hashtags: ["#fyp", "#trending", "#viral", "#tiktok", "#contentcreator"]
    };
  }
}
