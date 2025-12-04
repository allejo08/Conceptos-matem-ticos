export enum ModuleType {
  HOME = 'HOME',
  PARTE_TODO = 'PARTE_TODO',
  MEDIDA = 'MEDIDA',
  COCIENTE = 'COCIENTE',
  OPERADOR = 'OPERADOR',
  RAZON = 'RAZON',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface CoffeeScenario {
  title: string;
  description: string;
  icon: string;
  color: string;
  type: ModuleType;
}

export const RESEARCH_CONTEXT = `
El informe "Fracciones: Paradigmas, Enfoques y la Didáctica del Café" transforma la enseñanza de fracciones.
Puntos clave:
1. Dificultad: Las fracciones son un "nudo crítico" y requieren pensamiento racional, no mecánico.
2. Contextualización: Usar el "Proyecto Pedagógico Productivo Café San Juan".
3. 5 Subconstructos:
   - Parte-Todo: Cosecha (ej. 3/8 canastos).
   - Medida: Humedad/Recta numérica (ej. 11/100).
   - Cociente: Reparto (ej. 3 litros / 4 alumnos).
   - Operador: Recetas (ej. 1/2 de la dosis).
   - Razón: Relación (ej. Café:Agua 1:16).
4. Metodología: Modelos concretos, error como aprendizaje.
`;