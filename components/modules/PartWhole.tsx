import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

export const PartWhole: React.FC = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const totalBaskets = 8;
  const baskets = Array.from({ length: totalBaskets }, (_, i) => i);

  const toggleBasket = (index: number) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-red-500">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Parte-Todo: La Cosecha</h3>
      <p className="text-gray-600 mb-6">
        En el cafetal, cosechamos solo las cerezas maduras. Imagina que tienes 8 canastos posibles.
        <br/><span className="font-semibold text-red-600">Instrucción:</span> Selecciona los canastos que llenaste con café maduro.
      </p>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {baskets.map((index) => (
          <button
            key={index}
            onClick={() => toggleBasket(index)}
            className={`aspect-square rounded-lg flex items-center justify-center transition-all transform hover:scale-105 ${
              selected.includes(index)
                ? 'bg-red-100 border-2 border-red-500 text-red-600'
                : 'bg-gray-100 border-2 border-transparent text-gray-400 hover:bg-gray-200'
            }`}
          >
            <div className="text-center">
                <Coffee size={32} className={`mx-auto ${selected.includes(index) ? 'fill-current' : ''}`} />
                <span className="text-xs font-bold mt-1 block">Canasto {index + 1}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-red-50 rounded-lg p-4 text-center">
        <p className="text-lg text-gray-700 mb-2">Has representado la fracción:</p>
        <div className="flex items-center justify-center gap-4 text-4xl font-bold text-red-700">
          <div className="flex flex-col items-center">
            <span>{selected.length}</span>
            <div className="w-12 h-1 bg-red-700 rounded-full my-1"></div>
            <span>{totalBaskets}</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          {selected.length} partes seleccionadas de un todo de {totalBaskets}.
        </p>
      </div>
    </div>
  );
};