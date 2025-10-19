import React from 'react';
import { Activity, Pill, Stethoscope, Brain, Heart, ArrowRight, TrendingUp, Users, Shield, Clock } from 'lucide-react';

interface DashboardProps {
  setActiveModule: (module: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveModule }) => {
  const features = [
    {
      id: 'drug-analysis',
      title: 'Drug Analysis',
      icon: Pill,
      description: 'Check if medicines are banned, restricted, or approved in India. Get detailed contraindications and interaction warnings.',
      color: 'from-blue-500 to-blue-600',
      stats: '500+ Drugs Analyzed',
    },
    {
      id: 'treatment',
      title: 'Treatment Predictor',
      icon: Stethoscope,
      description: 'AI-powered treatment outcome simulation across surgery, medication, and lifestyle changes with recovery predictions.',
      color: 'from-teal-500 to-teal-600',
      stats: '85% Accuracy Rate',
    },
    {
      id: 'mental-health',
      title: 'Mental Health',
      icon: Brain,
      description: 'Monitor stress, anxiety, and depression. Get therapy recommendations and crisis alert system for mental wellness.',
      color: 'from-purple-500 to-purple-600',
      stats: 'Daily Monitoring',
    },
    {
      id: 'genetic',
      title: 'Genetic Detector',
      icon: Heart,
      description: 'Predict hereditary and lifestyle-based disease risks for the next 50 years with visual risk analysis.',
      color: 'from-rose-500 to-rose-600',
      stats: '50-Year Projection',
    },
  ];

  const quickStats = [
    { icon: Users, label: 'Users Helped', value: '10K+', color: 'text-blue-600' },
    { icon: TrendingUp, label: 'Accuracy Rate', value: '92%', color: 'text-green-600' },
    { icon: Shield, label: 'Safety Checks', value: '50K+', color: 'text-purple-600' },
    { icon: Clock, label: 'Response Time', value: '<2s', color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Welcome to MediScan AI</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your comprehensive healthcare assistant powered by artificial intelligence. 
          Get instant drug analysis, treatment predictions, mental health support, and genetic risk assessment.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center space-x-3">
              <stat.icon className={`${stat.color}`} size={24} />
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div
              key={feature.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${feature.color}`}></div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white`}>
                    <IconComponent size={24} />
                  </div>
                  <div className="text-sm text-gray-500 font-medium">{feature.stats}</div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                
                <button
                  onClick={() => setActiveModule(feature.id)}
                  className={`w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r ${feature.color} text-white rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105`}
                >
                  <span className="font-medium">Get Started</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Information Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl p-8 text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">Comprehensive Healthcare Analysis</h3>
            <p className="text-blue-100 leading-relaxed mb-6">
              MediScan AI integrates multiple healthcare modules to provide you with comprehensive health insights. 
              Our AI-powered system helps you make informed decisions about your health and treatment options.
            </p>
            <ul className="space-y-2 text-blue-100">
              <li>✓ Real-time drug safety verification</li>
              <li>✓ Treatment outcome predictions</li>
              <li>✓ Mental health monitoring</li>
              <li>✓ Long-term disease risk assessment</li>
            </ul>
          </div>
          <div className="text-center">
            <Activity size={120} className="mx-auto text-blue-200 mb-4" />
            <p className="text-sm text-blue-100">Advanced AI Healthcare Technology</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;