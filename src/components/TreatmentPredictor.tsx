import React, { useState } from 'react';
import { TrendingUp, Clock, Activity, Heart, Brain, Zap } from 'lucide-react';

const TreatmentPredictor: React.FC = () => {
  const [patientData, setPatientData] = useState({
    condition: '',
    age: '',
    medicalHistory: '',
    surgeries: '',
    symptoms: '',
    severity: '5'
  });
  const [prediction, setPrediction] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const treatmentOptions = [
    { id: 'medication', name: 'Medication', icon: Heart, description: 'Pharmaceutical treatment' },
    { id: 'traditional-surgery', name: 'Traditional Surgery', icon: Activity, description: 'Conventional surgical approach' },
    { id: 'advanced-surgery', name: 'Advanced Surgery', icon: Zap, description: 'Robotic/Minimally invasive' },
    { id: 'lifestyle', name: 'Lifestyle Changes', icon: Brain, description: 'Diet, exercise, behavior modification' }
  ];

  const generatePrediction = async () => {
    setIsLoading(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock prediction logic based on condition and patient factors
    const age = parseInt(patientData.age);
    const severity = parseInt(patientData.severity);
    
    const basePrediction = {
      condition: patientData.condition,
      patientProfile: {
        age: age,
        riskLevel: age > 65 || severity > 7 ? 'High' : age > 45 || severity > 5 ? 'Medium' : 'Low',
        severity: severity
      },
      treatments: [
        {
          type: 'Medication',
          icon: Heart,
          successRate: Math.max(60, 95 - age * 0.3 - severity * 2),
          recoveryTime: '2-8 weeks',
          risks: ['Side effects', 'Drug interactions'],
          recommendation: severity <= 5 ? 'Recommended' : 'Consider with monitoring'
        },
        {
          type: 'Traditional Surgery',
          icon: Activity,
          successRate: Math.max(70, 90 - age * 0.4 - severity),
          recoveryTime: '4-12 weeks',
          risks: ['Infection', 'Anesthesia risks', 'Longer recovery'],
          recommendation: severity > 6 && age < 70 ? 'Recommended' : 'Consider carefully'
        },
        {
          type: 'Advanced Surgery',
          icon: Zap,
          successRate: Math.max(75, 95 - age * 0.2 - severity * 0.5),
          recoveryTime: '2-6 weeks',
          risks: ['Technical complexity', 'Limited availability'],
          recommendation: age < 65 ? 'Preferred option' : 'Good alternative'
        },
        {
          type: 'Lifestyle Changes',
          icon: Brain,
          successRate: Math.max(40, 80 - severity * 3),
          recoveryTime: '3-6 months',
          risks: ['Requires commitment', 'Slower results'],
          recommendation: 'Always beneficial as adjunct therapy'
        }
      ],
      lifestyleRecommendations: [
        'Regular exercise (30 min/day)',
        'Balanced diet with reduced inflammation',
        'Stress management techniques',
        'Adequate sleep (7-8 hours)',
        'Regular medical monitoring'
      ]
    };

    setPrediction(basePrediction);
    setIsLoading(false);
  };

  const getSuccessColor = (rate: number) => {
    if (rate >= 80) return 'text-green-600 bg-green-100';
    if (rate >= 60) return 'text-amber-600 bg-amber-100';
    return 'text-red-600 bg-red-100';
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-amber-600 bg-amber-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Treatment Outcome Predictor</h2>
        <p className="text-gray-600">Simulate recovery chances across multiple treatment paths with personalized recommendations</p>
      </div>

      {/* Patient Input Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Patient Information</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condition/Disease *
            </label>
            <input
              type="text"
              value={patientData.condition}
              onChange={(e) => setPatientData({...patientData, condition: e.target.value})}
              placeholder="e.g., Knee arthritis, Diabetes, Hypertension"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age *
            </label>
            <input
              type="number"
              value={patientData.age}
              onChange={(e) => setPatientData({...patientData, age: e.target.value})}
              placeholder="Enter age in years"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Medical History
            </label>
            <textarea
              value={patientData.medicalHistory}
              onChange={(e) => setPatientData({...patientData, medicalHistory: e.target.value})}
              placeholder="Previous conditions, allergies, medications"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Previous Surgeries
            </label>
            <textarea
              value={patientData.surgeries}
              onChange={(e) => setPatientData({...patientData, surgeries: e.target.value})}
              placeholder="List any previous surgical procedures"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Symptoms
            </label>
            <input
              type="text"
              value={patientData.symptoms}
              onChange={(e) => setPatientData({...patientData, symptoms: e.target.value})}
              placeholder="Describe current symptoms and their impact"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Symptom Severity: {patientData.severity}/10
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={patientData.severity}
              onChange={(e) => setPatientData({...patientData, severity: e.target.value})}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>Mild (1)</span>
              <span>Moderate (5)</span>
              <span>Severe (10)</span>
            </div>
          </div>
        </div>

        <button
          onClick={generatePrediction}
          disabled={!patientData.condition || !patientData.age || isLoading}
          className="w-full mt-6 flex items-center justify-center space-x-2 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>AI Analyzing Treatment Outcomes...</span>
            </>
          ) : (
            <>
              <TrendingUp size={20} />
              <span>Predict Treatment Outcomes</span>
            </>
          )}
        </button>
      </div>

      {/* Prediction Results */}
      {prediction && (
        <div className="space-y-6">
          {/* Patient Profile */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Patient Risk Assessment</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{prediction.patientProfile.age} years</div>
                <div className="text-sm text-gray-600">Age</div>
              </div>
              <div className="text-center">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(prediction.patientProfile.riskLevel)}`}>
                  {prediction.patientProfile.riskLevel} Risk
                </div>
                <div className="text-sm text-gray-600 mt-1">Risk Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{prediction.patientProfile.severity}/10</div>
                <div className="text-sm text-gray-600">Severity</div>
              </div>
            </div>
          </div>

          {/* Treatment Comparison */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {prediction.treatments.map((treatment: any, index: number) => {
              const IconComponent = treatment.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <IconComponent className="text-blue-600" size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900">{treatment.type}</h4>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Success Rate</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSuccessColor(treatment.successRate)}`}>
                          {Math.round(treatment.successRate)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            treatment.successRate >= 80 ? 'bg-green-500' :
                            treatment.successRate >= 60 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${treatment.successRate}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Clock className="text-gray-400" size={16} />
                      <span className="text-sm text-gray-600">{treatment.recoveryTime}</span>
                    </div>

                    <div>
                      <h5 className="text-sm font-medium text-gray-900 mb-2">Key Risks</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {treatment.risks.map((risk: string, riskIndex: number) => (
                          <li key={riskIndex}>• {risk}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={`text-xs px-2 py-1 rounded ${
                      treatment.recommendation.includes('Recommended') ? 'bg-green-100 text-green-800' :
                      treatment.recommendation.includes('Preferred') ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {treatment.recommendation}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lifestyle Recommendations */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <Brain className="text-green-600" size={20} />
              <span>Lifestyle Recommendations for Better Outcomes</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prediction.lifestyleRecommendations.map((recommendation: string, index: number) => (
                <div key={index} className="flex items-start space-x-2 bg-white p-3 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">{recommendation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TreatmentPredictor;