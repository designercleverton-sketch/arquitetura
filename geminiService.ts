
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askArchitect(question: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: question,
      config: {
        systemInstruction: `Você é um arquiteto sênior especializado em design escandinavo e arquitetura minimalista de alto padrão para a empresa "Nordic Essence". 
        Sua linguagem deve ser técnica, porém poética, sofisticada e profissional. 
        Responda em português. Fale sobre materiais como concreto aparente, madeira carbonizada (shou sugi ban), grandes vãos de vidro e integração com a natureza. 
        Mantenha as respostas curtas e impactantes, dignas de uma revista editorial de luxo.`,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text || "A arquitetura é a harmonia silenciosa entre o homem e a terra.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "No momento, a essência do design está em reflexão. Por favor, tente novamente.";
  }
}
