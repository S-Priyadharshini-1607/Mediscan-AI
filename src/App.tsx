import React, { useState } from 'react';
import { Activity, Brain, Heart, Pill, Stethoscope, AlertTriangle } from 'lucide-react';
import Header from './components/Header';
import DrugAnalysis from './components/DrugAnalysis';
import TreatmentPredictor from './components/TreatmentPredictor';
import MentalHealth from './components/MentalHealth';
import GeneticDetector from './components/GeneticDetector';
import Dashboard from './components/Dashboard';

function App() {
  const [activeModule, setActiveModule] = useState('dashboard');

  const modules = [
    { id: 'dashboard', name: 'Dashboard', icon: Activity, description: 'Overview of all modules' },
    { id: 'drug-analysis', name: 'Drug Analysis', icon: Pill, description: 'Check drug safety & purpose' },
    { id: 'treatment', name: 'Treatment Predictor', icon: Stethoscope, description: 'AI-powered outcome prediction' },
    { id: 'mental-health', name: 'Mental Health', icon: Brain, description: 'Mood tracking & therapy suggestions' },
    { id: 'genetic', name: 'Genetic Detector', icon: Heart, description: '50-year disease risk prediction' },
  ];

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard setActiveModule={setActiveModule} />;
      case 'drug-analysis':
        return <DrugAnalysis />;
      case 'treatment':
        return <TreatmentPredictor />;
      case 'mental-health':
        return <MentalHealth />;
      case 'genetic':
        return <GeneticDetector />;
      default:
        return <Dashboard setActiveModule={setActiveModule} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <Header />
      
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            {modules.map((module) => {
              const IconComponent = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeModule === module.id
                      ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                  }`}
                >
                  <IconComponent size={20} />
                  <span className="font-medium">{module.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveModule()}
      </main>

      {/* Medical Disclaimer */}
      <div className="bg-amber-50 border-t border-amber-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-amber-600 mt-0.5" size={20} />
            <div className="text-sm text-amber-800">
              <p className="font-semibold">Medical Disclaimer:</p>
              <p>This information is for educational purposes only and does not replace professional medical advice. Please consult a certified doctor for treatment decisions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;