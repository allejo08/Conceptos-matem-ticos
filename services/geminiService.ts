import { GoogleGenAI } from "@google/genai";
import { RESEARCH_CONTEXT } from "../types";

const apiKey = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const sendMessageToTutor = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string
): Promise<string> => {
  if (!ai) {
    return "Error: API Key no configurada. Por favor verifica tu configuración.";
  }

  try {
    const model = ai.models.generateContent;
    
    // Construct the prompt with context manually since we aren't maintaining a persistent chat object session state in this simple service wrapper, 
    // or we can use the chat API. Let's use the Chat API for better context retention if we were persisting, 
    // but for this stateless request style, we'll build the context.
    
    // However, the best practice is to use the Chat feature.
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `Eres 'Profe Juan', un tutor de matemáticas amable, paciente y experto en la didáctica del café para estudiantes de bachillerato.
            
            Tu objetivo es ayudar a estudiantes que tienen dificultades académicas a entender las fracciones usando el contexto del "Proyecto Café San Juan".
            
            Contexto de la investigación:
            ${RESEARCH_CONTEXT}

            Reglas de interacción:
            1. Usa un lenguaje sencillo, motivador y directo. Evita tecnicismos complejos.
            2. Usa emojis relacionados con el café ☕, plantas 🌱, y matemáticas 📐.
            3. Cuando expliques un concepto, RELACIÓNALO siempre con el café (cosecha, secado, preparación).
            4. Si el estudiante se equivoca, celebra el error como una oportunidad de aprender (paradigma constructivista).
            5. Mantén las respuestas breves (máximo 3 párrafos).
            `,
            temperature: 0.7,
        },
        history: history.map(h => ({
            role: h.role,
            parts: h.parts
        }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "Lo siento, no pude procesar tu respuesta. Intenta de nuevo.";

  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Tuve un problema de conexión con el cafetal digital. ¿Podrías repetirlo?";
  }
};