import React, { useState } from 'react';
import { Scale } from 'lucide-react';

export const Operator: React.FC = () => {
  const [factor, setFactor] = useState(1); // 1 = normal, 0.5 = half, 2 = double
  
  const baseRecipe = [
    { name: "Café molido", amount: 60, unit: "g" },
    { name: "Agua", amount: 1000, unit: "ml" },
    { name: "Tiempo extracción", amount: 4, unit: "min" }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-purple-500">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Operador: La Receta</h3>
      <p className="text-gray-600 mb-6">
        La fracción actúa como un transformador. Si queremos media receta, multiplicamos todo por 1/2. Si queremos el doble, usamos un factor de 2.
      </p>

      <div className="flex justify-center gap-4 mb-8">
        <button 
            onClick={() => setFactor(0.5)}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${factor === 0.5 ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
            1/2 (Media)
        </button>
        <button 
             onClick={() => setFactor(1)}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${factor === 1 ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
            1 (Original)
        </button>
        <button 
             onClick={() => setFactor(2)}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${factor === 2 ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
            2/1 (Doble)
        </button>
      </div>

      <div className="bg-purple-50 rounded-lg p-6">
        <div className="flex items-center justify-center gap-2 mb-4 text-purple-800 font-bold">
            <Scale size={20} />
            <span>Receta Ajustada</span>
        </div>

        <div className="space-y-3">
            {baseRecipe.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-white p-3 rounded shadow-sm">
                    <span className="text-gray-700">{item.name}</span>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-xs line-through">{item.amount}</span>
                        <span className="text-purple-600 font-bold text-lg">
                            {item.amount * factor} {item.unit}
                        </span>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
            Operación: <span className="font-mono bg-white px-2 py-1 rounded">Cantidad Original × {factor === 0.5 ? '1/2' : factor}</span>
        </div>
      </div>
    </div>
  );
};