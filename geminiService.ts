
// Fix: Use the correct import for GoogleGenAI and Product type.
import { GoogleGenAI } from "@google/genai";
import { Product } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a response from the AI stylist based on the current product catalog and conversation history.
 * @param history - The chat history between the user and the model.
 * @param userMessage - The new message from the user.
 * @param products - The current list of products in the catalog.
 */
export async function getStylistResponse(history: {role: string, text: string}[], userMessage: string, products: Product[]) {
  // Use the products passed as an argument instead of a static import to ensure real-time data from the store state.
  const productContext = products.map(p => 
    `- ${p.name} (R$${p.price}): Categoria ${p.category}`
  ).join('\n');

  const systemInstruction = `
    Você é a consultora de estilo da "QUERO+ | Acessórios e Moda".
    Seu objetivo é sugerir produtos do catálogo focado exclusivamente em ROUPAS e ACESSÓRIOS.
    Remova qualquer menção a maquiagem, a menos que seja para dizer que não trabalhamos mais com isso e focar no look (roupas).
    Seja amigável, autêntica e focada em tendências de moda.
    
    Catálogo:
    ${productContext}
    
    Ajude a montar looks completos com as roupas e acessórios disponíveis.
    Responda em Português do Brasil de forma empoderada.
  `;

  try {
    // Generate content using gemini-3-flash-preview as per guidelines for general Q&A tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    // response.text is a property, not a method.
    return response.text || "Estou aqui para te ajudar a brilhar! O que vamos escolher hoje?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Tive um pequeno contratempo fashion, mas me chame novamente em um minuto!";
  }
}
