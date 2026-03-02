
import { GoogleGenAI, Type } from "@google/genai";
import { DentalMedia } from "../types";

const cleanJsonResponse = (text: string) => {
  if (!text) return "{}";
  let cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }
  return cleaned;
};

export const analyzeDentalMedia = async (media: DentalMedia[], clinicName: string): Promise<any> => {
  const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
  const model = "gemini-3.1-pro-preview";
  
  const validMedia = media.filter(m => m.file !== null);
  const parts = await Promise.all(
    validMedia.map(async (m) => {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve) => {
        reader.readAsDataURL(m.file!);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
      });
      return [
        { text: `Media Label: ${m.label} (${m.type}). Patient Note: ${m.patientNote || 'No specific note'}` },
        { inlineData: { mimeType: m.file!.type, data: base64 } }
      ];
    })
  );

  const flatParts = parts.flat();

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [
        ...flatParts, 
        { text: `Act as a senior dental consultant for ${clinicName}. Analyze these clinical views (photos and optional video). 
                 Specifically evaluate for:
                 1. Denture Shape & Fit: Check for alignment, bone support, and prosthetic integrity.
                 2. RCT (Root Canal Treatment): Identify teeth requiring endodontic intervention or showing existing RCT success/failure.
                 3. Braces/Orthodontics: Assess current alignment, bracket positioning, or need for orthodontic correction.
                 4. General Procedures: Identify cavities, gum disease, or other dental anomalies.
                 Cross-reference findings with authentic dental practices from government health sites (like CDC/WHO/IDA) and verified medical blogs. 
                 Return a professional diagnosis in JSON format.` }
      ] },
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendation: { type: Type.STRING },
            urgency: { type: Type.STRING }
          },
          required: ["summary", "concerns", "recommendation", "urgency"]
        }
      }
    });

    const result = JSON.parse(cleanJsonResponse(response.text || "{}"));
    // Extract grounding sources
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks.map((c: any) => ({
      title: c.web?.title || "Medical Resource",
      uri: c.web?.uri || "#"
    })).filter((s: any) => s.uri !== "#");

    return { ...result, sources };
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw error;
  }
};

/**
 * Fix: Uses gemini-3-pro-image-preview with required imageSize config.
 * Iterates through parts to find inlineData as per guidelines.
 */
export const generateMarketingImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        { text: `Ultra-realistic, professional dental marketing photography. ${prompt}. High-end clinical aesthetic, cinematic lighting, 8k resolution, photorealistic, sharp focus, clean and modern atmosphere. No text in image.` },
      ],
    },
    config: {
      imageConfig: { 
        aspectRatio: "1:1",
        imageSize: "4K" 
      },
    } as any,
  });

  const candidates = response.candidates || [];
  if (candidates.length > 0) {
    for (const part of candidates[0].content.parts) {
      // Find the image part, do not assume it is the first part.
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }
  throw new Error("Generation failed: No image data returned");
};
