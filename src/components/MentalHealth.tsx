import React, { useState } from 'react';
import { Brain, Heart, Moon, Zap, Users, AlertCircle, TrendingUp, Calendar } from 'lucide-react';

const MentalHealth: React.FC = () => {
  const [dailyData, setDailyData] = useState({
    stressLevel: '5',
    sleepHours: '',
    sleepQuality: '5',
    mood: '',
    workPressure: '5',
    personalPressure: '5',
    supportSystem: '',
    symptoms: ''
  });
  
  const [assessment, setAssessment] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const moodOptions = [
    { value: 'happy', label: 'Happy', color: 'bg-green-100 text-green-800', emoji: '😊' },
    { value: 'neutral', label: 'Neutral', color: 'bg-gray-100 text-gray-800', emoji: '😐' },
    { value: 'anxious', label: 'Anxious', color: 'bg-amber-100 text-amber-800', emoji: '😰' },
    { value: 'sad', label: 'Sad', color: 'bg-blue-100 text-blue-800', emoji: '😢' },
    { value: 'angry', label: 'Angry', color: 'bg-red-100 text-red-800', emoji: '😠' },
  ];

  const supportOptions = [
    { value: 'strong', label: 'Strong Support System' },
    { value: 'moderate', label: 'Moderate Support' },
    { value: 'limited', label: 'Limited Support' },
    { value: 'none', label: 'No Support System' }
  ];

  const analyzeMentalHealth = async () => {
    setIsLoading(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const stressLevel = parseInt(dailyData.stressLevel);
    const workPressure = parseInt(dailyData.workPressure);
    const personalPressure = parseInt(dailyData.personalPressure);
    const sleepQuality = parseInt(dailyData.sleepQuality);
    const sleepHours = parseFloat(dailyData.sleepHours);
    
    // Calculate mental health score
    const averagePressure = (stressLevel + workPressure + personalPressure) / 3;
    const sleepScore = sleepHours >= 7 && sleepQuality >= 6 ? 8 : sleepHours >= 6 ? 6 : 4;
    const moodScore = dailyData.mood === 'happy' ? 9 : dailyData.mood === 'neutral' ? 6 : 
                     dailyData.mood === 'anxious' ? 4 : dailyData.mood === 'sad' ? 3 : 2;
    const supportScore = dailyData.supportSystem === 'strong' ? 8 : 
                        dailyData.supportSystem === 'moderate' ? 6 : 
                        dailyData.supportSystem === 'limited' ? 4 : 2;
    
    const overallScore = Math.round((sleepScore + moodScore + supportScore + (10 - averagePressure)) / 4 * 10);
    
    let riskLevel = 'Low';
    let recommendations: string[] = [];
    let therapyType = 'Mindfulness';
    let crisisAlert = false;
    
    if (overallScore < 40) {
      riskLevel = 'High';
      crisisAlert = dailyData.mood === 'sad' && stressLevel > 8;
      therapyType = 'Cognitive Behavioral Therapy (CBT)';
      recommendations = [
        'Immediate professional counseling recommended',
        'Consider speaking with a mental health professional',
        'Emergency helpline: 1075 (Kiran Mental Health Helpline)',
        'Daily mood journaling',
        'Structured sleep schedule',
        'Limit caffeine and screen time before bed'
      ];
    } else if (overallScore < 60) {
      riskLevel = 'Medium';
      therapyType = 'Stress Management + Mindfulness';
      recommendations = [
        'Regular stress management techniques',
        'Improve sleep hygiene',
        'Connect with support system regularly',
        'Consider counseling sessions',
        'Practice deep breathing exercises',
        'Maintain regular exercise routine'
      ];
    } else {
      riskLevel = 'Low';
      therapyType = 'Preventive Wellness';
      recommendations = [
        'Maintain current positive habits',
        'Continue regular sleep schedule',
        'Practice gratitude journaling',
        'Engage in hobbies and social activities',
        'Regular mindfulness practice',
        'Monitor for any changes in mood patterns'
      ];
    }

    const therapyOptions = [
      {
        name: 'Cognitive Behavioral Therapy (CBT)',
        description: 'Helps identify and change negative thought patterns',
        duration: '12-16 sessions',
        effectiveness: '85%'
      },
      {
        name: 'Mindfulness-Based Stress Reduction',
        description: 'Meditation and awareness techniques for stress management',
        duration: '8-10 weeks',
        effectiveness: '78%'
      },
      {
        name: 'Interpersonal Therapy',
        description: 'Focus on improving relationships and social functioning',
        duration: '12-16 sessions',
        effectiveness: '80%'
      },
      {
        name: 'Lifestyle Counseling',
        description: 'Guidance on diet, exercise, and daily routine optimization',
        duration: '6-8 sessions',
        effectiveness: '70%'
      }
    ];

    setAssessment({
      overallScore,
      riskLevel,
      recommendations,
      therapyType,
      therapyOptions,
      crisisAlert,
      metrics: {
        stress: stressLevel,
        sleep: sleepScore,
        mood: moodScore,
        support: supportScore,
        pressure: averagePressure
      }
    });
    
    setIsLoading(false);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-amber-600 bg-amber-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Mental Health Assistant</h2>
        <p className="text-gray-600">Monitor your mental wellness, track mood patterns, and get personalized therapy recommendations</p>
      </div>

      {/* Daily Assessment Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
          <Calendar className="text-purple-600" size={20} />
          <span>Daily Mental Health Check-in</span>
        </h3>
        
        <div className="space-y-6">
          {/* Stress Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Daily Stress Level: {dailyData.stressLevel}/10
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={dailyData.stressLevel}
              onChange={(e) => setDailyData({...dailyData, stressLevel: e.target.value})}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>Calm (1)</span>
              <span>Moderate (5)</span>
              <span>Overwhelmed (10)</span>
            </div>
          </div>

          {/* Sleep */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Moon className="inline mr-1" size={16} />
                Sleep Hours Last Night
              </label>
              <input
                type="number"
                step="0.5"
                value={dailyData.sleepHours}
                onChange={(e) => setDailyData({...dailyData, sleepHours: e.target.value})}
                placeholder="e.g., 7.5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sleep Quality: {dailyData.sleepQuality}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={dailyData.sleepQuality}
                onChange={(e) => setDailyData({...dailyData, sleepQuality: e.target.value})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Mood Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Heart className="inline mr-1" size={16} />
              Current Mood
            </label>
            <div className="grid grid-cols-5 gap-3">
              {moodOptions.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setDailyData({...dailyData, mood: mood.value})}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    dailyData.mood === mood.value
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{mood.emoji}</div>
                  <div className="text-xs font-medium">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Pressure Levels */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Zap className="inline mr-1" size={16} />
                Work/School Pressure: {dailyData.workPressure}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={dailyData.workPressure}
                onChange={(e) => setDailyData({...dailyData, workPressure: e.target.value})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Personal Life Pressure: {dailyData.personalPressure}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={dailyData.personalPressure}
                onChange={(e) => setDailyData({...dailyData, personalPressure: e.target.value})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Support System */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="inline mr-1" size={16} />
              Support System Availability
            </label>
            <select
              value={dailyData.supportSystem}
              onChange={(e) => setDailyData({...dailyData, supportSystem: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select support level</option>
              {supportOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>

          {/* Symptoms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Symptoms or Concerns
            </label>
            <textarea
              value={dailyData.symptoms}
              onChange={(e) => setDailyData({...dailyData, symptoms: e.target.value})}
              placeholder="Any anxiety, depression symptoms, mood changes, etc."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <button
            onClick={analyzeMentalHealth}
            disabled={!dailyData.sleepHours || !dailyData.mood || !dailyData.supportSystem || isLoading}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing Mental Health...</span>
              </>
            ) : (
              <>
                <Brain size={20} />
                <span>Get Mental Health Assessment</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Assessment Results */}
      {assessment && (
        <div className="space-y-6">
          {/* Crisis Alert */}
          {assessment.crisisAlert && (
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertCircle className="text-red-600 mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-bold text-red-800 mb-2">Crisis Alert</h3>
                  <p className="text-red-700 mb-3">
                    Your responses indicate you may need immediate support. Please consider contacting a mental health professional or crisis helpline.
                  </p>
                  <div className="bg-red-100 p-3 rounded-lg">
                    <p className="text-red-800 font-medium">🚨 Emergency Contacts:</p>
                    <p className="text-red-700">• Kiran Mental Health Helpline: 1075</p>
                    <p className="text-red-700">• Emergency Services: 112</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Overall Score */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mental Wellness Score</h3>
              <div className={`text-5xl font-bold mb-2 ${getScoreColor(assessment.overallScore)}`}>
                {assessment.overallScore}%
              </div>
              <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getRiskColor(assessment.riskLevel)}`}>
                {assessment.riskLevel} Risk Level
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{assessment.metrics.stress}/10</div>
                <div className="text-sm text-gray-600">Stress Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{assessment.metrics.sleep}/10</div>
                <div className="text-sm text-gray-600">Sleep Quality</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{assessment.metrics.mood}/10</div>
                <div className="text-sm text-gray-600">Mood Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{assessment.metrics.support}/10</div>
                <div className="text-sm text-gray-600">Support System</div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <TrendingUp className="text-purple-600" size={20} />
              <span>Personalized Recommendations</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {assessment.recommendations.map((rec: string, index: number) => (
                <div key={index} className="flex items-start space-x-2 p-3 bg-purple-50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Therapy Options */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Therapy Options</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {assessment.therapyOptions.map((therapy: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">{therapy.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{therapy.description}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Duration: {therapy.duration}</span>
                    <span className="text-green-600 font-medium">{therapy.effectiveness} effective</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentalHealth;