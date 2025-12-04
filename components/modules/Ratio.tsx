import React, { useState } from 'react';
import { ArrowLeftRight, Coffee } from 'lucide-react';

export const Ratio: React.FC = () => {
  const [water, setWater] = useState(16);
  // Coffee is fixed at 1 part for this demo to show 1:N ratio easily
  const coffee = 1;

  const getStrength = (w: number) => {
      if (w < 12) return "Muy Fuerte";
      if (w > 18) return "Muy Suave";
      return "Balanceado";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-amber-800">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Razón: La Preparación</h3>
      <p className="text-gray-600 mb-6">
        La razón compara dos magnitudes. En el café, la "Ratio" es la relación entre gramos de café y mililitros de agua. 
        <br/>Una ratio común es 1:16 (1g de café por 16g de agua).
      </p>

      <div className="flex flex-col items-center mb-8">
        <div className="flex items-center gap-4 text-2xl font-bold text-gray-800 mb-4">
            <div className="flex flex-col items-center">
                <Coffee size={32} className="text-amber-900" />
                <span className="text-sm mt-1">1g Café</span>
            </div>
            <span className="text-amber-600">:</span>
            <div className="flex flex-col items-center">
                <div className="relative">
                    <Coffee size={32} className="text-blue-500" />
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">W</span>
                </div>
                <span className="text-sm mt-1">{water}g Agua</span>
            </div>
        </div>

        <input
          type="range"
          min="5"
          max="25"
          value={water}
          onChange={(e) => setWater(parseInt(e.target.value))}
          className="w-full max-w-xs accent-amber-800"
        />
         <div className="flex justify-between w-full max-w-xs text-xs text-gray-400 mt-2">
            <span>Fuerte (1:5)</span>
            <span>Suave (1:25)</span>
        </div>
      </div>

      <div className="bg-amber-50 rounded-lg p-6 text-center">
         <div className="flex items-center justify-center gap-2 mb-2">
            <ArrowLeftRight className="text-amber-800" />
            <span className="font-bold text-xl text-amber-900">Ratio 1:{water}</span>
         </div>
         <p className="text-gray-700">
            Significa: Por cada 1 gramo de café, usamos {water} gramos de agua.
         </p>
         <div className={`mt-4 inline-block px-4 py-2 rounded-full font-bold text-white transition-colors ${
             water < 12 ? 'bg-amber-900' : water > 18 ? 'bg-blue-300' : 'bg-green-600'
         }`}>
             Sabor: {getStrength(water)}
         </div>
         
         <div className="mt-4 pt-4 border-t border-amber-200 text-sm text-gray-500">
            Escrito como fracción: <span className="font-bold">1/{water}</span> (Relación parte a parte)
         </div>
      </div>
    </div>
  );
};