import React, { useState } from 'react';
import { Ruler } from 'lucide-react';

export const Measure: React.FC = () => {
  const [humidity, setHumidity] = useState(50);

  // Café ideal humidity is roughly 10-12%
  const getFeedback = (val: number) => {
    if (val < 10) return "Muy seco (Riesgo de quiebre)";
    if (val > 12 && val < 20) return "Aún húmedo";
    if (val >= 20) return "Mojado";
    return "¡Punto óptimo! (Pergamino seco)";
  };

  const getColor = (val: number) => {
      if (val >= 10 && val <= 12) return "text-green-600";
      return "text-orange-600";
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-orange-500">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Medida: El Secado</h3>
      <p className="text-gray-600 mb-6">
        La fracción también es un punto en la recta. El café debe secarse hasta llegar al 11% de humedad aproximadamente (11/100).
        <br/><span className="font-semibold text-orange-600">Instrucción:</span> Mueve el deslizador para encontrar el punto óptimo de secado.
      </p>

      <div className="relative mb-12 px-4">
        {/* Number Line Visual */}
        <div className="h-4 bg-gray-200 rounded-full w-full relative">
            <div 
                className="absolute top-0 left-0 h-full bg-orange-400 rounded-full opacity-50 transition-all duration-300"
                style={{ width: `${humidity}%` }}
            ></div>
            {/* Target Zone */}
            <div className="absolute top-0 left-[10%] w-[2%] h-full bg-green-500 z-10"></div>
        </div>
        
        <input
          type="range"
          min="0"
          max="100"
          value={humidity}
          onChange={(e) => setHumidity(parseInt(e.target.value))}
          className="w-full mt-6 accent-orange-600 cursor-pointer"
        />

        {/* Labels */}
        <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
          <span>0/100</span>
          <span>50/100</span>
          <span>100/100</span>
        </div>
      </div>

      <div className="bg-orange-50 rounded-lg p-4 text-center">
        <div className="flex flex-col items-center">
            <Ruler size={40} className="text-orange-600 mb-2" />
            <h4 className="text-3xl font-bold text-gray-800">
                {humidity} <span className="text-xl text-gray-500">%</span>
            </h4>
            <div className="text-xl font-bold text-gray-600 my-2">
                 = <span className="text-orange-600">{humidity}</span> / 100
            </div>
            <p className={`font-semibold ${getColor(humidity)}`}>
                {getFeedback(humidity)}
            </p>
        </div>
      </div>
    </div>
  );
};