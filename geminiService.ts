
import { GoogleGenAI } from "@google/genai";

// Fix: Always use a named parameter and direct process.env.API_KEY for initialization.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTutorExplanation = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres un experto en Gestión Documental y Archivística. 
      Explica de forma clara, técnica pero didáctica el siguiente tema para un estudiante de nivel técnico: ${topic}. 
      Usa ejemplos prácticos del entorno laboral colombiano (Ley 594 de 2000). 
      Formato: Markdown. Sé conciso pero profundo.`,
    });
    // Fix: Access response.text directly (not as a method) as per guidelines.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo sentimos, el tutor experto no está disponible en este momento. Por favor, revisa el material de estudio.";
  }
};
