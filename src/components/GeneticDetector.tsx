import React, { useState } from 'react';
import { AArrowDown as DNA, Heart, Brain, Activity, AlertTriangle, TrendingUp, Eye, Zap } from 'lucide-react';

const GeneticDetector: React.FC = () => {
  const [geneticData, setGeneticData] = useState({
    name: '',
    age: '',
    gender: '',
    familyHistory: {
      diabetes: false,
      heartDisease: false,
      cancer: false,
      mentalDisorders: false,
      hypertension: false,
      stroke: false,
      alzheimers: false,
      arthritis: false
    },
    lifestyle: {
      diet: '',
      smoking: '',
      alcohol: '',
      exercise: '',
      stressLevel: '5'
    },
    environment: {
      location: '',
      pollutionExposure: '5'
    }
  });

  const [prediction, setPrediction] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const dietOptions = [
    { value: 'excellent', label: 'Excellent (Mediterranean/Balanced)' },
    { value: 'good', label: 'Good (Mostly healthy)' },
    { value: 'average', label: 'Average (Mixed diet)' },
    { value: 'poor', label: 'Poor (Processed/Fast food)' }
  ];

  const exerciseOptions = [
    { value: 'high', label: 'High (>5 times/week)' },
    { value: 'moderate', label: 'Moderate (3-4 times/week)' },
    { value: 'low', label: 'Low (1-2 times/week)' },
    { value: 'none', label: 'Sedentary lifestyle' }
  ];

  const generatePrediction = async () => {
    setIsLoading(true);
    
    // Simulate AI genetic analysis
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    const age = parseInt(geneticData.age);
    const familyRiskFactors = Object.values(geneticData.familyHistory).filter(Boolean).length;
    
    // Calculate base risk factors
    const ageRisk = age < 30 ? 1 : age < 50 ? 1.5 : age < 65 ? 2 : 2.5;
    const familyRisk = familyRiskFactors * 0.3 + 1;
    
    // Lifestyle modifiers
    const dietModifier = {
      excellent: 0.7, good: 0.85, average: 1, poor: 1.3
    }[geneticData.lifestyle.diet as keyof typeof dietModifier] || 1;
    
    const exerciseModifier = {
      high: 0.6, moderate: 0.8, low: 1.1, none: 1.4
    }[geneticData.lifestyle.exercise as keyof typeof exerciseModifier] || 1;
    
    const smokingModifier = geneticData.lifestyle.smoking === 'yes' ? 1.5 : 
                           geneticData.lifestyle.smoking === 'former' ? 1.2 : 0.9;
    
    const alcoholModifier = geneticData.lifestyle.alcohol === 'heavy' ? 1.3 :
                           geneticData.lifestyle.alcohol === 'moderate' ? 1 : 0.95;
    
    const stressModifier = 1 + (parseInt(geneticData.lifestyle.stressLevel) - 5) * 0.05;
    const pollutionModifier = 1 + (parseInt(geneticData.environment.pollutionExposure) - 5) * 0.03;
    
    // Disease risk calculations
    const diseases = [
      {
        name: 'Type 2 Diabetes',
        icon: Activity,
        baseRisk: geneticData.familyHistory.diabetes ? 25 : 12,
        color: 'from-red-400 to-red-500'
      },
      {
        name: 'Cardiovascular Disease',
        icon: Heart,
        baseRisk: geneticData.familyHistory.heartDisease ? 30 : 15,
        color: 'from-red-500 to-red-600'
      },
      {
        name: 'Hypertension',
        icon: TrendingUp,
        baseRisk: geneticData.familyHistory.hypertension ? 35 : 20,
        color: 'from-orange-400 to-orange-500'
      },
      {
        name: 'Cancer (Various)',
        icon: AlertTriangle,
        baseRisk: geneticData.familyHistory.cancer ? 20 : 8,
        color: 'from-purple-400 to-purple-500'
      },
      {
        name: 'Mental Health Disorders',
        icon: Brain,
        baseRisk: geneticData.familyHistory.mentalDisorders ? 22 : 10,
        color: 'from-blue-400 to-blue-500'
      },
      {
        name: 'Alzheimer\'s Disease',
        icon: Brain,
        baseRisk: geneticData.familyHistory.alzheimers ? 15 : 5,
        color: 'from-indigo-400 to-indigo-500'
      },
      {
        name: 'Stroke',
        icon: Zap,
        baseRisk: geneticData.familyHistory.stroke ? 18 : 7,
        color: 'from-yellow-400 to-yellow-500'
      },
      {
        name: 'Arthritis',
        icon: Eye,
        baseRisk: geneticData.familyHistory.arthritis ? 25 : 12,
        color: 'from-green-400 to-green-500'
      }
    ];

    const calculatedRisks = diseases.map(disease => {
      const totalModifier = ageRisk * familyRisk * dietModifier * exerciseModifier * 
                           smokingModifier * alcoholModifier * stressModifier * pollutionModifier;
      
      const adjustedRisk = Math.min(disease.baseRisk * totalModifier, 85);
      
      return {
        ...disease,
        risk: Math.round(adjustedRisk),
        decade1: Math.round(adjustedRisk * 0.1),
        decade2: Math.round(adjustedRisk * 0.2),
        decade3: Math.round(adjustedRisk * 0.4),
        decade4: Math.round(adjustedRisk * 0.7),
        decade5: Math.round(adjustedRisk)
      };
    });

    // Sort by risk level
    calculatedRisks.sort((a, b) => b.risk - a.risk);

    const preventiveMeasures = [
      'Regular health screenings every 2-3 years',
      'Maintain healthy BMI (18.5-24.9)',
      'Follow Mediterranean diet pattern',
      'Exercise 150 minutes/week moderate intensity',
      'Limit alcohol consumption',
      'Quit smoking completely',
      'Manage stress through meditation/yoga',
      'Get 7-8 hours quality sleep',
      'Stay hydrated (8-10 glasses water/day)',
      'Regular dental and eye checkups'
    ];

    const screeningSchedule = {
      'Age 30-39': ['Blood pressure annually', 'Cholesterol every 5 years', 'Diabetes screening every 3 years'],
      'Age 40-49': ['Mammogram/Prostate screening', 'Eye exam every 2 years', 'Skin cancer screening'],
      'Age 50+': ['Colonoscopy every 10 years', 'Bone density screening', 'Annual comprehensive physical'],
      'High Risk': ['Cardiac stress test', 'Genetic counseling', 'Specialized screening based on family history']
    };

    setPrediction({
      risks: calculatedRisks,
      overallRiskLevel: calculatedRisks[0].risk > 40 ? 'High' : 
                       calculatedRisks[0].risk > 25 ? 'Moderate' : 'Low',
      preventiveMeasures,
      screeningSchedule,
      lifestyleImpact: {
        diet: Math.round((1 - dietModifier) * 100),
        exercise: Math.round((1 - exerciseModifier) * 100),
        smoking: Math.round((smokingModifier - 1) * 100),
        stress: Math.round((stressModifier - 1) * 100)
      }
    });
    
    setIsLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Future Genetic Disease Detector</h2>
        <p className="text-gray-600">Predict hereditary and lifestyle-based disease risks for the next 50 years</p>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <DNA className="text-green-600" size={20} />
          <span>Genetic & Lifestyle Profile</span>
        </h3>

        <div className="space-y-8">
          {/* Basic Information */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Basic Information</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={geneticData.name}
                onChange={(e) => setGeneticData({...geneticData, name: e.target.value})}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
              <input
                type="number"
                placeholder="Age"
                value={geneticData.age}
                onChange={(e) => setGeneticData({...geneticData, age: e.target.value})}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
              <select
                value={geneticData.gender}
                onChange={(e) => setGeneticData({...geneticData, gender: e.target.value})}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Family History */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Family Medical History</h4>
            <div className="grid md:grid-cols-4 gap-4">
              {Object.entries(geneticData.familyHistory).map(([condition, checked]) => (
                <label key={condition} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setGeneticData({
                      ...geneticData,
                      familyHistory: {
                        ...geneticData.familyHistory,
                        [condition]: e.target.checked
                      }
                    })}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="text-sm capitalize">{condition.replace(/([A-Z])/g, ' $1')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Lifestyle Habits */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Lifestyle Habits</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Diet Quality</label>
                <select
                  value={geneticData.lifestyle.diet}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    lifestyle: {...geneticData.lifestyle, diet: e.target.value}
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select diet quality</option>
                  {dietOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Exercise Frequency</label>
                <select
                  value={geneticData.lifestyle.exercise}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    lifestyle: {...geneticData.lifestyle, exercise: e.target.value}
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select exercise level</option>
                  {exerciseOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Smoking Status</label>
                <select
                  value={geneticData.lifestyle.smoking}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    lifestyle: {...geneticData.lifestyle, smoking: e.target.value}
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select smoking status</option>
                  <option value="never">Never smoked</option>
                  <option value="former">Former smoker</option>
                  <option value="yes">Current smoker</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Alcohol Consumption</label>
                <select
                  value={geneticData.lifestyle.alcohol}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    lifestyle: {...geneticData.lifestyle, alcohol: e.target.value}
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select alcohol consumption</option>
                  <option value="none">Non-drinker</option>
                  <option value="light">Light (1-3 drinks/week)</option>
                  <option value="moderate">Moderate (4-7 drinks/week)</option>
                  <option value="heavy">{"Heavy (>7 drinks/week)"}</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stress Level: {geneticData.lifestyle.stressLevel}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={geneticData.lifestyle.stressLevel}
                onChange={(e) => setGeneticData({
                  ...geneticData,
                  lifestyle: {...geneticData.lifestyle, stressLevel: e.target.value}
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Environment */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Environmental Factors</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select
                  value={geneticData.environment.location}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    environment: {...geneticData.environment, location: e.target.value}
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select location type</option>
                  <option value="rural">Rural area</option>
                  <option value="suburban">Suburban</option>
                  <option value="urban">Urban/City</option>
                  <option value="industrial">Industrial area</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pollution Exposure: {geneticData.environment.pollutionExposure}/10
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={geneticData.environment.pollutionExposure}
                  onChange={(e) => setGeneticData({
                    ...geneticData,
                    environment: {...geneticData.environment, pollutionExposure: e.target.value}
                  })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          <button
            onClick={generatePrediction}
            disabled={!geneticData.name || !geneticData.age || !geneticData.gender || isLoading}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing Genetic Risk Factors...</span>
              </>
            ) : (
              <>
                <DNA size={20} />
                <span>Generate 50-Year Disease Risk Prediction</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Prediction Results */}
      {prediction && (
        <div className="space-y-6">
          {/* Risk Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Disease Risk Analysis (50-Year Projection)</h3>
            
            {/* Pie Chart Visualization */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Top Disease Risks</h4>
                <div className="space-y-4">
                  {prediction.risks.slice(0, 5).map((disease: any, index: number) => {
                    const IconComponent = disease.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${disease.color} text-white`}>
                          <IconComponent size={16} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-gray-900">{disease.name}</span>
                            <span className="text-lg font-bold text-gray-900">{disease.risk}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full bg-gradient-to-r ${disease.color}`}
                              style={{ width: `${disease.risk}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Risk Timeline (Decades)</h4>
                <div className="space-y-3">
                  {prediction.risks.slice(0, 3).map((disease: any, index: number) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <h5 className="font-medium text-gray-900 mb-3">{disease.name}</h5>
                      <div className="grid grid-cols-5 gap-2">
                        {[disease.decade1, disease.decade2, disease.decade3, disease.decade4, disease.decade5].map((risk, decadeIndex) => (
                          <div key={decadeIndex} className="text-center">
                            <div className={`text-sm font-bold ${risk > 15 ? 'text-red-600' : risk > 8 ? 'text-amber-600' : 'text-green-600'}`}>
                              {risk}%
                            </div>
                            <div className="text-xs text-gray-500">{(decadeIndex + 1) * 10}s</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Preventive Measures */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <Heart className="text-green-600" size={20} />
              <span>Preventive Measures & Lifestyle Modifications</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {prediction.preventiveMeasures.map((measure: string, index: number) => (
                <div key={index} className="flex items-start space-x-2 bg-white p-3 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{measure}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Screening Schedule */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Screening Schedule</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(prediction.screeningSchedule).map(([ageGroup, screenings]: [string, any]) => (
                <div key={ageGroup} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-3">{ageGroup}</h4>
                  <ul className="space-y-2">
                    {screenings.map((screening: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                        <span>{screening}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeneticDetector;