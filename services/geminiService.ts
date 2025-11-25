import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-build' });

/**
 * Generates a try-on image using Gemini.
 * Uses gemini-2.5-flash-image for balanced performance and quality.
 */
export const generateTryOn = async (personBase64: string, garmentBase64: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash-image';

    const prompt = `
      You are an expert fashion stylist and image editor.
      Task: Create a realistic "Virtual Try-On" image.
      
      Inputs:
      1. First image: A person.
      2. Second image: A clothing item (garment).
      
      Instructions:
      - Generate a new image of the person from the first image wearing the garment from the second image.
      - Preserve the person's identity, facial features, skin tone, body shape, and pose exactly as they are in the first image.
      - Replace the original clothing on the person with the new garment.
      - Ensure the new garment fits the person's body naturally, following the folds and posture.
      - Match the lighting and shadows of the garment to the person's environment.
      - Maintain the original background.
      - Output high visual quality and realism.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: personBase64
            }
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: garmentBase64
            }
          }
        ]
      },
      // Using thinking config if available/supported by the specific model version in future, 
      // but for standard 2.5-flash-image we just stick to basic config or empty.
      // We rely on the prompt for quality.
    });

    // Check for inlineData (image) in the response parts
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
        throw new Error("No content generated.");
    }

    let imageBase64: string | undefined;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        imageBase64 = part.inlineData.data;
        break; // Found the image
      }
    }

    if (!imageBase64) {
      // Sometimes models might refuse and return text only (e.g., safety violation)
      const textPart = parts.find(p => p.text);
      if (textPart) {
          throw new Error(`The model returned text instead of an image: "${textPart.text}"`);
      }
      throw new Error("The model did not return a valid image.");
    }

    return `data:image/jpeg;base64,${imageBase64}`;

  } catch (error: any) {
    console.error("Gemini Service Error:", error);
    // Enhance error message for common issues
    if (error.message?.includes("SAFETY")) {
      throw new Error("The generation was blocked by safety settings. Please ensure uploaded images are appropriate.");
    }
    throw error;
  }
};
