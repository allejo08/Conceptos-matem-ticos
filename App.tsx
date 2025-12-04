import React, { useState } from 'react';
import { Home, Ruler, PieChart, Divide, Scale, ArrowRightLeft, BookOpen, Coffee } from 'lucide-react';
import { ModuleType, CoffeeScenario } from './types';
import { ChatTutor } from './components/ChatTutor';
import { PartWhole } from './components/modules/PartWhole';
import { Measure } from './components/modules/Measure';
import { Quotient } from './components/modules/Quotient';
import { Operator } from './components/modules/Operator';
import { Ratio } from './components/modules/Ratio';

const scenarios: CoffeeScenario[] = [
  {
    title: "Parte-Todo",
    description: "Selección de canastos y cerezas maduras.",
    icon: "PieChart",
    color: "bg-red-500",
    type: ModuleType.PARTE_TODO
  },
  {
    title: "Medida",
    description: "Humedad en el secado y la recta numérica.",
    icon: "Ruler",
    color: "bg-orange-500",
    type: ModuleType.MEDIDA
  },
  {
    title: "Cociente",
    description: "Reparto de litros de café entre personas.",
    icon: "Divide",
    color: "bg-blue-500",
    type: ModuleType.COCIENTE
  },
  {
    title: "Operador",
    description: "Ajuste de recetas e ingredientes.",
    icon: "Scale",
    color: "bg-purple-500",
    type: ModuleType.OPERADOR
  },
  {
    title: "Razón",
    description: "Relación café vs. agua en la preparación.",
    icon: "ArrowRightLeft",
    color: "bg-amber-600",
    type: ModuleType.RAZON
  }
];

const App: React.FC = () => {
  const [currentModule, setCurrentModule] = useState<ModuleType>(ModuleType.HOME);

  const renderModule = () => {
    switch (currentModule) {
      case ModuleType.PARTE_TODO: return <PartWhole />;
      case ModuleType.MEDIDA: return <Measure />;
      case ModuleType.COCIENTE: return <Quotient />;
      case ModuleType.OPERADOR: return <Operator />;
      case ModuleType.RAZON: return <Ratio />;
      default: return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-amber-100 rounded-xl p-6 border-l-4 border-amber-700 mb-4">
            <h2 className="text-2xl font-bold text-amber-900 flex items-center gap-2">
                <BookOpen size={24}/> ¿De qué trata esta app?
            </h2>
            <p className="mt-2 text-amber-900 leading-relaxed">
              Basado en el estudio <em>"Fracciones: Paradigmas, Enfoques y la Didáctica del Café"</em>, esta aplicación te ayuda a entender las matemáticas a través de la práctica real. Olvida la memorización mecánica; aquí aprenderás construyendo significados en el cafetal.
            </p>
          </div>
          {scenarios.map((scenario) => (
            <button
              key={scenario.type}
              onClick={() => setCurrentModule(scenario.type)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left group border border-gray-100"
            >
              <div className={`h-3 w-full ${scenario.color}`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-lg bg-gray-50 text-gray-700 group-hover:bg-gray-100 group-hover:scale-110 transition-transform`}>
                    {getIcon(scenario.icon)}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-amber-700 transition-colors">{scenario.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{scenario.description}</p>
                <div className="mt-4 flex items-center text-amber-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Explorar <span className="ml-1">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      );
    }
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'PieChart': return <PieChart size={28} />;
      case 'Ruler': return <Ruler size={28} />;
      case 'Divide': return <Divide size={28} />;
      case 'Scale': return <Scale size={28} />;
      case 'ArrowRightLeft': return <ArrowRightLeft size={28} />;
      default: return <Coffee size={28} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F6] text-gray-800 pb-20">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-amber-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => setCurrentModule(ModuleType.HOME)}
            >
              <div className="bg-amber-700 p-2 rounded-lg text-white">
                 <Coffee size={24} />
              </div>
              <div>
                  <h1 className="text-xl font-bold text-gray-900 leading-none">Café San Juan</h1>
                  <span className="text-xs text-amber-600 font-medium">Matemáticas Contextuales</span>
              </div>
            </div>
            {currentModule !== ModuleType.HOME && (
                <button 
                    onClick={() => setCurrentModule(ModuleType.HOME)}
                    className="text-sm font-medium text-gray-500 hover:text-amber-700 px-3 py-1 rounded-md hover:bg-amber-50 transition-colors"
                >
                    Volver al Inicio
                </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
            {currentModule !== ModuleType.HOME && (
                 <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">
                    Módulo Interactivo
                 </h2>
            )}
            {renderModule()}
        </div>
      </main>

      {/* Floating Chat Tutor */}
      <ChatTutor />
    </div>
  );
};

export default App;