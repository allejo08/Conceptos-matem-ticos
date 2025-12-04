import React, { useState } from 'react';
import { Users, Droplets } from 'lucide-react';

export const Quotient: React.FC = () => {
  const [liters, setLiters] = useState(3);
  const [students, setStudents] = useState(4);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto border-t-4 border-blue-500">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Cociente: El Reparto</h3>
      <p className="text-gray-600 mb-6">
        Una fracción es el resultado de una división. Si preparamos café para los trabajadores o estudiantes, debemos repartir cantidades iguales.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-blue-50 p-4 rounded-xl flex flex-col items-center">
            <label className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
                <Droplets size={18} /> Litros de Café
            </label>
            <input 
                type="number" 
                min="1" 
                max="10" 
                value={liters} 
                onChange={(e) => setLiters(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full text-center text-3xl font-bold text-blue-600 bg-white border-2 border-blue-200 rounded-lg py-2"
            />
        </div>
        <div className="bg-blue-50 p-4 rounded-xl flex flex-col items-center">
            <label className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
                <Users size={18} /> Personas
            </label>
             <input 
                type="number" 
                min="1" 
                max="20" 
                value={students} 
                onChange={(e) => setStudents(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full text-center text-3xl font-bold text-blue-600 bg-white border-2 border-blue-200 rounded-lg py-2"
            />
        </div>
      </div>

      <div className="bg-blue-100 rounded-lg p-6 text-center">
        <p className="text-lg text-gray-700 mb-4">A cada persona le corresponde:</p>
        
        <div className="flex items-center justify-center gap-6">
            <div className="flex flex-col items-center bg-white p-4 rounded-lg shadow-sm">
                <span className="text-4xl font-bold text-blue-700">{liters}</span>
                <div className="w-12 h-1 bg-blue-700 rounded-full my-2"></div>
                <span className="text-4xl font-bold text-blue-700">{students}</span>
            </div>
            <span className="text-2xl text-gray-500 font-bold">=</span>
            <div className="bg-white p-4 rounded-lg shadow-sm">
                <span className="text-4xl font-bold text-green-600">
                    {(liters / students).toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 ml-2">litros</span>
            </div>
        </div>
        
        <p className="mt-6 text-sm text-gray-600 italic">
            "Dividimos {liters} litros entre {students} personas".
        </p>
      </div>
    </div>
  );
};