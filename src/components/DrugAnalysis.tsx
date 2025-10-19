import React, { useState } from 'react';
import { Search, AlertTriangle, CheckCircle, XCircle, Info, Clock, Shield } from 'lucide-react';

const DrugAnalysis: React.FC = () => {
  const [drugName, setDrugName] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [purpose, setPurpose] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock drug database for demonstration
  const drugDatabase = {
    'nimesulide': {
      name: 'Nimesulide',
      purpose: 'Anti-inflammatory, pain relief, fever reduction',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Banned for children under 12 years due to liver toxicity risk. Adult use requires medical supervision.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Can worsen liver injury and cause severe hepatotoxicity' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'May affect kidney function' },
        { symptom: 'fever', risk: 'low', warning: 'Effective for fever but safer alternatives like paracetamol preferred' }
      ],
      dosage: 'Adults: 100mg twice daily after meals',
      timing: 'Take with food to reduce stomach irritation',
      sideEffects: ['Nausea', 'Dizziness', 'Liver toxicity', 'Skin rash']
    },
    'paracetamol': {
      name: 'Paracetamol (Acetaminophen)',
      purpose: 'Pain relief, fever reduction',
      status: 'Approved',
      statusColor: 'green',
      details: 'Safe and effective for pain and fever when used as directed. First-line treatment for mild to moderate pain.',
      interactions: [
        { symptom: 'liver disease', risk: 'medium', warning: 'Use with caution in liver disease; reduce dose' },
        { symptom: 'alcohol use', risk: 'medium', warning: 'Increased risk of liver damage with chronic alcohol use' },
        { symptom: 'fever', risk: 'low', warning: 'Excellent choice for fever reduction' }
      ],
      dosage: 'Adults: 500-1000mg every 4-6 hours (max 4g/day)',
      timing: 'Can be taken with or without food',
      sideEffects: ['Rare: Liver toxicity with overdose', 'Allergic reactions']
    },
    'aspirin': {
      name: 'Aspirin (Acetylsalicylic Acid)',
      purpose: 'Pain relief, fever reduction, anti-inflammatory, blood thinning',
      status: 'Approved',
      statusColor: 'green',
      details: 'Effective for pain, fever, and cardiovascular protection. Requires caution with bleeding disorders.',
      interactions: [
        { symptom: 'bleeding disorders', risk: 'high', warning: 'Increases bleeding risk significantly' },
        { symptom: 'stomach ulcers', risk: 'high', warning: 'Can cause or worsen gastric ulcers' },
        { symptom: 'asthma', risk: 'medium', warning: 'May trigger bronchospasm in sensitive individuals' }
      ],
      dosage: 'Adults: 325-650mg every 4 hours for pain/fever; 81mg daily for cardioprotection',
      timing: 'Take with food to reduce stomach irritation',
      sideEffects: ['Stomach irritation', 'Increased bleeding', 'Tinnitus', 'Allergic reactions']
    },
    'ibuprofen': {
      name: 'Ibuprofen',
      purpose: 'Anti-inflammatory, pain relief, fever reduction',
      status: 'Approved',
      statusColor: 'green',
      details: 'NSAID effective for inflammation, pain, and fever. Use with caution in elderly and those with kidney/heart issues.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Can worsen kidney function and cause acute kidney injury' },
        { symptom: 'heart disease', risk: 'high', warning: 'Increased risk of heart attack and stroke' },
        { symptom: 'stomach ulcers', risk: 'high', warning: 'Can cause gastric bleeding and ulcers' },
        { symptom: 'hypertension', risk: 'medium', warning: 'May increase blood pressure' }
      ],
      dosage: 'Adults: 200-400mg every 4-6 hours (max 1200mg/day OTC)',
      timing: 'Take with food or milk to reduce stomach irritation',
      sideEffects: ['Stomach upset', 'Nausea', 'Dizziness', 'Headache', 'Rash']
    },
    'diclofenac': {
      name: 'Diclofenac',
      purpose: 'Anti-inflammatory, pain relief for arthritis and muscle pain',
      status: 'Approved',
      statusColor: 'green',
      details: 'Potent NSAID for inflammatory conditions. Requires monitoring for cardiovascular and GI risks.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Increased cardiovascular risk, especially with long-term use' },
        { symptom: 'kidney disease', risk: 'high', warning: 'Can cause kidney damage and fluid retention' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Monitor liver function during treatment' },
        { symptom: 'stomach problems', risk: 'high', warning: 'High risk of gastric ulcers and bleeding' }
      ],
      dosage: 'Adults: 25-50mg 2-3 times daily',
      timing: 'Take with food to minimize gastric irritation',
      sideEffects: ['Stomach pain', 'Nausea', 'Diarrhea', 'Dizziness', 'Headache']
    },
    'metformin': {
      name: 'Metformin',
      purpose: 'Type 2 diabetes management, blood sugar control',
      status: 'Approved',
      statusColor: 'green',
      details: 'First-line treatment for Type 2 diabetes. Helps control blood sugar and may aid weight management.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Contraindicated in severe kidney disease due to lactic acidosis risk' },
        { symptom: 'liver disease', risk: 'high', warning: 'Avoid in severe liver disease' },
        { symptom: 'heart failure', risk: 'medium', warning: 'Use with caution in unstable heart failure' },
        { symptom: 'alcohol use', risk: 'medium', warning: 'Excessive alcohol increases lactic acidosis risk' }
      ],
      dosage: 'Adults: Start 500mg twice daily, max 2000mg/day',
      timing: 'Take with meals to reduce gastrointestinal side effects',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Metallic taste', 'Vitamin B12 deficiency']
    },
    'amlodipine': {
      name: 'Amlodipine',
      purpose: 'High blood pressure, angina treatment',
      status: 'Approved',
      statusColor: 'green',
      details: 'Calcium channel blocker for hypertension and angina. Generally well-tolerated with once-daily dosing.',
      interactions: [
        { symptom: 'low blood pressure', risk: 'high', warning: 'Can cause dangerous hypotension' },
        { symptom: 'heart failure', risk: 'medium', warning: 'Use with caution in severe heart failure' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose adjustment needed in liver impairment' }
      ],
      dosage: 'Adults: 2.5-10mg once daily',
      timing: 'Can be taken with or without food, preferably same time daily',
      sideEffects: ['Ankle swelling', 'Dizziness', 'Flushing', 'Fatigue', 'Palpitations']
    },
    'atorvastatin': {
      name: 'Atorvastatin',
      purpose: 'Cholesterol reduction, cardiovascular disease prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'HMG-CoA reductase inhibitor (statin) for lowering cholesterol and preventing heart disease.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Monitor liver enzymes; contraindicated in active liver disease' },
        { symptom: 'muscle pain', risk: 'medium', warning: 'Can cause muscle damage (rhabdomyolysis)' },
        { symptom: 'diabetes', risk: 'low', warning: 'May slightly increase blood sugar levels' }
      ],
      dosage: 'Adults: 10-80mg once daily',
      timing: 'Take in evening, with or without food',
      sideEffects: ['Muscle pain', 'Headache', 'Nausea', 'Diarrhea', 'Liver enzyme elevation']
    },
    'omeprazole': {
      name: 'Omeprazole',
      purpose: 'Acid reflux, stomach ulcers, GERD treatment',
      status: 'Approved',
      statusColor: 'green',
      details: 'Proton pump inhibitor that reduces stomach acid production. Effective for acid-related disorders.',
      interactions: [
        { symptom: 'osteoporosis', risk: 'medium', warning: 'Long-term use may increase fracture risk' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'May increase risk of chronic kidney disease' },
        { symptom: 'magnesium deficiency', risk: 'medium', warning: 'Long-term use can cause low magnesium' }
      ],
      dosage: 'Adults: 20-40mg once daily',
      timing: 'Take 30-60 minutes before breakfast',
      sideEffects: ['Headache', 'Nausea', 'Diarrhea', 'Stomach pain', 'Dizziness']
    },
    'ciprofloxacin': {
      name: 'Ciprofloxacin',
      purpose: 'Bacterial infections, UTI, respiratory infections',
      status: 'Approved',
      statusColor: 'green',
      details: 'Fluoroquinolone antibiotic for various bacterial infections. Use only when necessary due to resistance concerns.',
      interactions: [
        { symptom: 'tendon problems', risk: 'high', warning: 'Increased risk of tendon rupture, especially in elderly' },
        { symptom: 'seizures', risk: 'medium', warning: 'May lower seizure threshold' },
        { symptom: 'heart rhythm problems', risk: 'medium', warning: 'Can cause QT prolongation' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May cause blood sugar fluctuations' }
      ],
      dosage: 'Adults: 250-750mg twice daily depending on infection',
      timing: 'Take 2 hours before or 6 hours after dairy products or antacids',
      sideEffects: ['Nausea', 'Diarrhea', 'Dizziness', 'Headache', 'Insomnia']
    },
    'azithromycin': {
      name: 'Azithromycin',
      purpose: 'Bacterial infections, respiratory tract infections',
      status: 'Approved',
      statusColor: 'green',
      details: 'Macrolide antibiotic with broad spectrum activity. Often used for respiratory and skin infections.',
      interactions: [
        { symptom: 'heart rhythm problems', risk: 'high', warning: 'Can cause dangerous heart rhythm changes' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Use with caution in liver impairment' },
        { symptom: 'myasthenia gravis', risk: 'medium', warning: 'May worsen muscle weakness' }
      ],
      dosage: 'Adults: 500mg on day 1, then 250mg daily for 4 days',
      timing: 'Can be taken with or without food',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach pain', 'Vomiting', 'Headache']
    },
    'losartan': {
      name: 'Losartan',
      purpose: 'High blood pressure, diabetic kidney disease',
      status: 'Approved',
      statusColor: 'green',
      details: 'Angiotensin receptor blocker (ARB) for hypertension and kidney protection in diabetes.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Monitor kidney function; may worsen in severe disease' },
        { symptom: 'high potassium', risk: 'medium', warning: 'Can increase potassium levels' },
        { symptom: 'low blood pressure', risk: 'medium', warning: 'May cause excessive blood pressure reduction' }
      ],
      dosage: 'Adults: 25-100mg once daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Dizziness', 'Fatigue', 'Cough', 'Diarrhea', 'Back pain']
    },
    'tramadol': {
      name: 'Tramadol',
      purpose: 'Moderate to severe pain relief',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Opioid-like pain medication requiring prescription. Risk of dependence and abuse potential.',
      interactions: [
        { symptom: 'seizures', risk: 'high', warning: 'Significantly increases seizure risk' },
        { symptom: 'depression', risk: 'high', warning: 'Can worsen depression and increase suicide risk' },
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause dangerous breathing depression' },
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' }
      ],
      dosage: 'Adults: 50-100mg every 4-6 hours (max 400mg/day)',
      timing: 'Can be taken with or without food',
      sideEffects: ['Nausea', 'Dizziness', 'Constipation', 'Headache', 'Drowsiness']
    },
    'phenylbutazone': {
      name: 'Phenylbutazone',
      purpose: 'Anti-inflammatory (veterinary use primarily)',
      status: 'Banned',
      statusColor: 'red',
      details: 'Banned for human use in India due to serious blood disorders and bone marrow toxicity.',
      interactions: [
        { symptom: 'any condition', risk: 'high', warning: 'Banned for human use - can cause fatal blood disorders' }
      ],
      dosage: 'Not applicable - banned for human use',
      timing: 'Not applicable - banned for human use',
      sideEffects: ['Aplastic anemia', 'Blood disorders', 'Liver toxicity', 'Kidney damage']
    },
    'sibutramine': {
      name: 'Sibutramine',
      purpose: 'Weight loss (formerly)',
      status: 'Banned',
      statusColor: 'red',
      details: 'Banned worldwide including India due to increased cardiovascular risks and stroke.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Banned due to heart attack and stroke risk' },
        { symptom: 'high blood pressure', risk: 'high', warning: 'Significantly increases blood pressure' }
      ],
      dosage: 'Not applicable - banned',
      timing: 'Not applicable - banned',
      sideEffects: ['Heart attack', 'Stroke', 'High blood pressure', 'Arrhythmias']
    },
    'cetirizine': {
      name: 'Cetirizine',
      purpose: 'Allergies, hay fever, urticaria',
      status: 'Approved',
      statusColor: 'green',
      details: 'Second-generation antihistamine for allergic reactions. Less sedating than first-generation antihistamines.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment needed in kidney impairment' },
        { symptom: 'drowsiness', risk: 'low', warning: 'May cause mild drowsiness' }
      ],
      dosage: 'Adults: 10mg once daily',
      timing: 'Can be taken with or without food, preferably evening',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Fatigue', 'Dizziness', 'Headache']
    },
    'montelukast': {
      name: 'Montelukast',
      purpose: 'Asthma, allergic rhinitis prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Leukotriene receptor antagonist for asthma and allergy prevention. Not for acute asthma attacks.',
      interactions: [
        { symptom: 'depression', risk: 'medium', warning: 'May cause mood changes and depression' },
        { symptom: 'behavioral changes', risk: 'medium', warning: 'Monitor for agitation and suicidal thoughts' }
      ],
      dosage: 'Adults: 10mg once daily',
      timing: 'Take in evening, with or without food',
      sideEffects: ['Headache', 'Dizziness', 'Stomach pain', 'Fatigue', 'Mood changes']
    },
    'ranitidine': {
      name: 'Ranitidine',
      purpose: 'Acid reflux, stomach ulcers (formerly)',
      status: 'Banned',
      statusColor: 'red',
      details: 'Withdrawn globally including India due to NDMA (carcinogenic) contamination concerns.',
      interactions: [
        { symptom: 'any condition', risk: 'high', warning: 'Banned due to cancer-causing impurities' }
      ],
      dosage: 'Not applicable - banned',
      timing: 'Not applicable - banned',
      sideEffects: ['Cancer risk from NDMA contamination']
    },
    'insulin': {
      name: 'Insulin (Human/Analog)',
      purpose: 'Diabetes management, blood sugar control',
      status: 'Approved',
      statusColor: 'green',
      details: 'Essential hormone for diabetes management. Multiple types available (rapid, short, intermediate, long-acting).',
      interactions: [
        { symptom: 'low blood sugar', risk: 'high', warning: 'Can cause dangerous hypoglycemia' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment may be needed' },
        { symptom: 'infection', risk: 'medium', warning: 'Illness may affect insulin requirements' }
      ],
      dosage: 'Individualized based on blood sugar levels and type',
      timing: 'Timing varies by insulin type - follow specific instructions',
      sideEffects: ['Hypoglycemia', 'Weight gain', 'Injection site reactions', 'Lipodystrophy']
    },
    'warfarin': {
      name: 'Warfarin',
      purpose: 'Blood clot prevention, anticoagulation',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticoagulant requiring regular monitoring. Used for stroke prevention and clot treatment.',
      interactions: [
        { symptom: 'bleeding', risk: 'high', warning: 'Significantly increases bleeding risk' },
        { symptom: 'liver disease', risk: 'high', warning: 'Contraindicated in severe liver disease' },
        { symptom: 'vitamin k foods', risk: 'medium', warning: 'Green leafy vegetables can affect effectiveness' }
      ],
      dosage: 'Adults: 2-10mg daily (individualized based on INR)',
      timing: 'Take at same time daily, with or without food',
      sideEffects: ['Bleeding', 'Bruising', 'Hair loss', 'Skin necrosis', 'Purple toe syndrome']
    },
    'amoxicillin': {
      name: 'Amoxicillin',
      purpose: 'Bacterial infections, respiratory tract infections',
      status: 'Approved',
      statusColor: 'green',
      details: 'Penicillin antibiotic for various bacterial infections. Generally well-tolerated.',
      interactions: [
        { symptom: 'penicillin allergy', risk: 'high', warning: 'Contraindicated in penicillin allergy' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment needed in kidney impairment' },
        { symptom: 'diarrhea', risk: 'medium', warning: 'May cause antibiotic-associated diarrhea' }
      ],
      dosage: 'Adults: 250-500mg every 8 hours',
      timing: 'Can be taken with or without food',
      sideEffects: ['Nausea', 'Diarrhea', 'Skin rash', 'Allergic reactions']
    },
    'cephalexin': {
      name: 'Cephalexin',
      purpose: 'Bacterial infections, skin and soft tissue infections',
      status: 'Approved',
      statusColor: 'green',
      details: 'First-generation cephalosporin antibiotic for gram-positive bacterial infections.',
      interactions: [
        { symptom: 'penicillin allergy', risk: 'medium', warning: 'Cross-reactivity possible with penicillin allergy' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment required in kidney disease' }
      ],
      dosage: 'Adults: 250-500mg every 6 hours',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Dizziness']
    },
    'doxycycline': {
      name: 'Doxycycline',
      purpose: 'Bacterial infections, acne, malaria prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Tetracycline antibiotic with broad spectrum activity. Used for various infections.',
      interactions: [
        { symptom: 'pregnancy', risk: 'high', warning: 'Contraindicated in pregnancy - affects bone/teeth development' },
        { symptom: 'dairy products', risk: 'medium', warning: 'Dairy products reduce absorption' },
        { symptom: 'sun exposure', risk: 'medium', warning: 'Increases photosensitivity' }
      ],
      dosage: 'Adults: 100mg twice daily',
      timing: 'Take with plenty of water, avoid lying down for 30 minutes',
      sideEffects: ['Nausea', 'Photosensitivity', 'Esophageal irritation', 'Diarrhea']
    },
    'fluconazole': {
      name: 'Fluconazole',
      purpose: 'Fungal infections, candidiasis',
      status: 'Approved',
      statusColor: 'green',
      details: 'Antifungal medication for yeast and fungal infections.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Monitor liver function; can cause hepatotoxicity' },
        { symptom: 'heart rhythm problems', risk: 'medium', warning: 'May cause QT prolongation' },
        { symptom: 'warfarin use', risk: 'high', warning: 'Increases warfarin effect and bleeding risk' }
      ],
      dosage: 'Adults: 150mg single dose for vaginal candidiasis; 200-400mg daily for systemic infections',
      timing: 'Can be taken with or without food',
      sideEffects: ['Nausea', 'Headache', 'Stomach pain', 'Dizziness', 'Skin rash']
    },
    'prednisolone': {
      name: 'Prednisolone',
      purpose: 'Inflammation, allergic reactions, autoimmune conditions',
      status: 'Approved',
      statusColor: 'green',
      details: 'Corticosteroid for reducing inflammation and suppressing immune system.',
      interactions: [
        { symptom: 'diabetes', risk: 'high', warning: 'Significantly increases blood sugar levels' },
        { symptom: 'infections', risk: 'high', warning: 'Suppresses immune system, increases infection risk' },
        { symptom: 'osteoporosis', risk: 'high', warning: 'Long-term use causes bone loss' },
        { symptom: 'hypertension', risk: 'medium', warning: 'Can increase blood pressure' }
      ],
      dosage: 'Adults: 5-60mg daily depending on condition',
      timing: 'Take with food to reduce stomach irritation, preferably morning',
      sideEffects: ['Weight gain', 'Mood changes', 'Increased appetite', 'Insomnia', 'High blood sugar']
    },
    'salbutamol': {
      name: 'Salbutamol (Albuterol)',
      purpose: 'Asthma, bronchospasm relief',
      status: 'Approved',
      statusColor: 'green',
      details: 'Beta-2 agonist bronchodilator for acute asthma relief and prevention.',
      interactions: [
        { symptom: 'heart disease', risk: 'medium', warning: 'Can cause palpitations and increased heart rate' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May increase blood sugar levels' },
        { symptom: 'hyperthyroidism', risk: 'medium', warning: 'Use with caution in thyroid disorders' }
      ],
      dosage: 'Adults: 2-4 puffs every 4-6 hours as needed',
      timing: 'Use as needed for bronchospasm; rinse mouth after use',
      sideEffects: ['Tremor', 'Palpitations', 'Headache', 'Nervousness', 'Throat irritation']
    },
    'levothyroxine': {
      name: 'Levothyroxine',
      purpose: 'Hypothyroidism, thyroid hormone replacement',
      status: 'Approved',
      statusColor: 'green',
      details: 'Synthetic thyroid hormone for treating underactive thyroid.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Can worsen angina and cause arrhythmias' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May increase insulin requirements' },
        { symptom: 'calcium supplements', risk: 'medium', warning: 'Calcium reduces absorption' }
      ],
      dosage: 'Adults: 25-200mcg daily (individualized)',
      timing: 'Take on empty stomach, 30-60 minutes before breakfast',
      sideEffects: ['Palpitations', 'Insomnia', 'Tremor', 'Weight loss', 'Heat intolerance']
    },
    'furosemide': {
      name: 'Furosemide',
      purpose: 'Fluid retention, heart failure, hypertension',
      status: 'Approved',
      statusColor: 'green',
      details: 'Loop diuretic for removing excess fluid from the body.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Can worsen kidney function' },
        { symptom: 'dehydration', risk: 'high', warning: 'Can cause severe dehydration and electrolyte imbalance' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May increase blood sugar levels' },
        { symptom: 'gout', risk: 'medium', warning: 'Can precipitate gout attacks' }
      ],
      dosage: 'Adults: 20-80mg daily',
      timing: 'Take in morning to avoid nighttime urination',
      sideEffects: ['Dehydration', 'Dizziness', 'Electrolyte imbalance', 'Kidney problems']
    },
    'digoxin': {
      name: 'Digoxin',
      purpose: 'Heart failure, atrial fibrillation',
      status: 'Approved',
      statusColor: 'green',
      details: 'Cardiac glycoside for heart rhythm and contractility. Requires careful monitoring.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Increased risk of toxicity in kidney disease' },
        { symptom: 'low potassium', risk: 'high', warning: 'Hypokalemia increases digoxin toxicity risk' },
        { symptom: 'thyroid disease', risk: 'medium', warning: 'Thyroid disorders affect digoxin levels' }
      ],
      dosage: 'Adults: 0.125-0.25mg daily',
      timing: 'Take at same time daily, with or without food',
      sideEffects: ['Nausea', 'Vomiting', 'Visual disturbances', 'Arrhythmias', 'Confusion']
    },
    'spironolactone': {
      name: 'Spironolactone',
      purpose: 'Heart failure, hypertension, fluid retention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Potassium-sparing diuretic and aldosterone antagonist.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Can cause dangerous potassium elevation' },
        { symptom: 'high potassium', risk: 'high', warning: 'Contraindicated in hyperkalemia' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Use with caution in liver impairment' }
      ],
      dosage: 'Adults: 25-100mg daily',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['High potassium', 'Dizziness', 'Breast tenderness', 'Menstrual irregularities']
    },
    'hydrochlorothiazide': {
      name: 'Hydrochlorothiazide (HCTZ)',
      purpose: 'Hypertension, fluid retention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Thiazide diuretic commonly used for blood pressure control.',
      interactions: [
        { symptom: 'diabetes', risk: 'medium', warning: 'Can increase blood sugar levels' },
        { symptom: 'gout', risk: 'medium', warning: 'May precipitate gout attacks' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Less effective in severe kidney disease' },
        { symptom: 'low sodium', risk: 'medium', warning: 'Can cause hyponatremia' }
      ],
      dosage: 'Adults: 12.5-50mg daily',
      timing: 'Take in morning to avoid nighttime urination',
      sideEffects: ['Dizziness', 'Electrolyte imbalance', 'Increased urination', 'Photosensitivity']
    },
    'lisinopril': {
      name: 'Lisinopril',
      purpose: 'Hypertension, heart failure, post-MI protection',
      status: 'Approved',
      statusColor: 'green',
      details: 'ACE inhibitor for blood pressure control and heart protection.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Monitor kidney function; can worsen kidney disease' },
        { symptom: 'high potassium', risk: 'high', warning: 'Can cause dangerous potassium elevation' },
        { symptom: 'pregnancy', risk: 'high', warning: 'Contraindicated in pregnancy' },
        { symptom: 'angioedema history', risk: 'high', warning: 'Contraindicated if previous angioedema' }
      ],
      dosage: 'Adults: 2.5-40mg daily',
      timing: 'Can be taken with or without food, same time daily',
      sideEffects: ['Dry cough', 'Dizziness', 'High potassium', 'Angioedema', 'Fatigue']
    },
    'metoprolol': {
      name: 'Metoprolol',
      purpose: 'Hypertension, angina, heart failure',
      status: 'Approved',
      statusColor: 'green',
      details: 'Beta-blocker for heart rate and blood pressure control.',
      interactions: [
        { symptom: 'asthma', risk: 'high', warning: 'Can worsen bronchospasm in asthma' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May mask hypoglycemia symptoms' },
        { symptom: 'heart block', risk: 'high', warning: 'Contraindicated in severe heart block' },
        { symptom: 'depression', risk: 'medium', warning: 'May worsen depression' }
      ],
      dosage: 'Adults: 25-200mg twice daily',
      timing: 'Take with food, same times daily',
      sideEffects: ['Fatigue', 'Dizziness', 'Cold hands/feet', 'Depression', 'Slow heart rate']
    },
    'simvastatin': {
      name: 'Simvastatin',
      purpose: 'High cholesterol, cardiovascular disease prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'HMG-CoA reductase inhibitor (statin) for cholesterol management.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Monitor liver enzymes; contraindicated in active liver disease' },
        { symptom: 'muscle pain', risk: 'medium', warning: 'Can cause muscle damage (rhabdomyolysis)' },
        { symptom: 'grapefruit consumption', risk: 'high', warning: 'Grapefruit significantly increases drug levels' }
      ],
      dosage: 'Adults: 10-40mg once daily',
      timing: 'Take in evening with or without food',
      sideEffects: ['Muscle pain', 'Headache', 'Nausea', 'Liver enzyme elevation', 'Memory problems']
    },
    'clopidogrel': {
      name: 'Clopidogrel',
      purpose: 'Blood clot prevention, post-stroke/heart attack',
      status: 'Approved',
      statusColor: 'green',
      details: 'Antiplatelet medication for preventing blood clots.',
      interactions: [
        { symptom: 'bleeding disorders', risk: 'high', warning: 'Significantly increases bleeding risk' },
        { symptom: 'stomach ulcers', risk: 'high', warning: 'Can cause or worsen gastric bleeding' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Reduced effectiveness in some liver conditions' }
      ],
      dosage: 'Adults: 75mg once daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Bleeding', 'Bruising', 'Stomach upset', 'Headache', 'Dizziness']
    },
    'gabapentin': {
      name: 'Gabapentin',
      purpose: 'Neuropathic pain, seizures, restless leg syndrome',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticonvulsant used for nerve pain and seizure control.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Dose adjustment required in kidney disease' },
        { symptom: 'depression', risk: 'medium', warning: 'May increase suicidal thoughts' },
        { symptom: 'respiratory problems', risk: 'medium', warning: 'Can cause respiratory depression' }
      ],
      dosage: 'Adults: 300-1800mg daily in divided doses',
      timing: 'Can be taken with or without food',
      sideEffects: ['Dizziness', 'Drowsiness', 'Fatigue', 'Weight gain', 'Swelling']
    },
    'pregabalin': {
      name: 'Pregabalin',
      purpose: 'Neuropathic pain, fibromyalgia, anxiety',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticonvulsant for nerve pain and anxiety disorders.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Dose adjustment required in kidney impairment' },
        { symptom: 'heart failure', risk: 'medium', warning: 'May worsen heart failure' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May cause weight gain affecting diabetes control' }
      ],
      dosage: 'Adults: 150-600mg daily in divided doses',
      timing: 'Can be taken with or without food',
      sideEffects: ['Dizziness', 'Drowsiness', 'Weight gain', 'Swelling', 'Blurred vision']
    },
    'alprazolam': {
      name: 'Alprazolam',
      purpose: 'Anxiety disorders, panic attacks',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Benzodiazepine for anxiety. Controlled substance with addiction potential.',
      interactions: [
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol - can be fatal' },
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause respiratory depression' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Prolonged effects in liver disease' },
        { symptom: 'depression', risk: 'medium', warning: 'May worsen depression' }
      ],
      dosage: 'Adults: 0.25-2mg daily in divided doses',
      timing: 'Take as prescribed, avoid sudden discontinuation',
      sideEffects: ['Drowsiness', 'Dizziness', 'Memory problems', 'Dependence', 'Withdrawal symptoms']
    },
    'lorazepam': {
      name: 'Lorazepam',
      purpose: 'Anxiety, insomnia, seizures',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Benzodiazepine for anxiety and seizure control. Controlled substance.',
      interactions: [
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' },
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause respiratory depression' },
        { symptom: 'elderly', risk: 'high', warning: 'Increased fall risk and confusion in elderly' }
      ],
      dosage: 'Adults: 1-6mg daily in divided doses',
      timing: 'Take as prescribed, avoid abrupt discontinuation',
      sideEffects: ['Sedation', 'Confusion', 'Memory impairment', 'Dependence', 'Withdrawal']
    },
    'zolpidem': {
      name: 'Zolpidem',
      purpose: 'Insomnia, sleep disorders',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Non-benzodiazepine sleep aid. Controlled substance with abuse potential.',
      interactions: [
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' },
        { symptom: 'respiratory problems', risk: 'medium', warning: 'Can worsen sleep apnea' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose reduction needed in liver disease' }
      ],
      dosage: 'Adults: 5-10mg at bedtime',
      timing: 'Take immediately before bedtime, ensure 7-8 hours for sleep',
      sideEffects: ['Drowsiness', 'Dizziness', 'Memory problems', 'Sleep-walking', 'Dependence']
    },
    'sertraline': {
      name: 'Sertraline',
      purpose: 'Depression, anxiety, PTSD, OCD',
      status: 'Approved',
      statusColor: 'green',
      details: 'SSRI antidepressant for mood and anxiety disorders.',
      interactions: [
        { symptom: 'suicidal thoughts', risk: 'high', warning: 'May increase suicidal thoughts in young adults' },
        { symptom: 'bleeding disorders', risk: 'medium', warning: 'Increases bleeding risk' },
        { symptom: 'mania', risk: 'medium', warning: 'Can trigger manic episodes in bipolar disorder' }
      ],
      dosage: 'Adults: 25-200mg daily',
      timing: 'Take with food, same time daily',
      sideEffects: ['Nausea', 'Diarrhea', 'Insomnia', 'Sexual dysfunction', 'Weight changes']
    },
    'escitalopram': {
      name: 'Escitalopram',
      purpose: 'Depression, generalized anxiety disorder',
      status: 'Approved',
      statusColor: 'green',
      details: 'SSRI antidepressant with fewer side effects than other SSRIs.',
      interactions: [
        { symptom: 'suicidal thoughts', risk: 'high', warning: 'Monitor for increased suicidal ideation' },
        { symptom: 'heart rhythm problems', risk: 'medium', warning: 'Can cause QT prolongation' },
        { symptom: 'bleeding', risk: 'medium', warning: 'Increases bleeding risk' }
      ],
      dosage: 'Adults: 10-20mg daily',
      timing: 'Can be taken with or without food, same time daily',
      sideEffects: ['Nausea', 'Headache', 'Insomnia', 'Sexual dysfunction', 'Fatigue']
    },
    'amitriptyline': {
      name: 'Amitriptyline',
      purpose: 'Depression, neuropathic pain, migraine prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Tricyclic antidepressant also used for chronic pain conditions.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Can cause dangerous heart rhythm changes' },
        { symptom: 'glaucoma', risk: 'high', warning: 'Contraindicated in narrow-angle glaucoma' },
        { symptom: 'prostate problems', risk: 'medium', warning: 'Can worsen urinary retention' },
        { symptom: 'elderly', risk: 'high', warning: 'Increased risk of falls and confusion' }
      ],
      dosage: 'Adults: 25-150mg daily',
      timing: 'Take at bedtime due to sedating effects',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Constipation', 'Weight gain', 'Blurred vision']
    },
    'risperidone': {
      name: 'Risperidone',
      purpose: 'Schizophrenia, bipolar disorder, autism irritability',
      status: 'Approved',
      statusColor: 'green',
      details: 'Atypical antipsychotic for psychotic and mood disorders.',
      interactions: [
        { symptom: 'diabetes', risk: 'high', warning: 'Can cause significant blood sugar elevation' },
        { symptom: 'heart disease', risk: 'high', warning: 'Increased risk of stroke and heart problems' },
        { symptom: 'parkinson disease', risk: 'high', warning: 'Can worsen Parkinson symptoms' },
        { symptom: 'elderly dementia', risk: 'high', warning: 'Increased mortality risk in elderly with dementia' }
      ],
      dosage: 'Adults: 1-6mg daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Weight gain', 'Drowsiness', 'Movement disorders', 'High prolactin', 'Diabetes risk']
    },
    'quetiapine': {
      name: 'Quetiapine',
      purpose: 'Schizophrenia, bipolar disorder, depression adjunct',
      status: 'Approved',
      statusColor: 'green',
      details: 'Atypical antipsychotic with mood stabilizing properties.',
      interactions: [
        { symptom: 'diabetes', risk: 'high', warning: 'Significant risk of diabetes and weight gain' },
        { symptom: 'heart disease', risk: 'medium', warning: 'Can cause orthostatic hypotension' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose adjustment needed in liver impairment' }
      ],
      dosage: 'Adults: 25-800mg daily depending on indication',
      timing: 'Take with food, bedtime for immediate-release',
      sideEffects: ['Sedation', 'Weight gain', 'Dizziness', 'Dry mouth', 'Constipation']
    },
    'lithium': {
      name: 'Lithium',
      purpose: 'Bipolar disorder, mania prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Mood stabilizer requiring regular blood level monitoring.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Can cause kidney damage; requires monitoring' },
        { symptom: 'dehydration', risk: 'high', warning: 'Dehydration increases lithium toxicity risk' },
        { symptom: 'thyroid problems', risk: 'medium', warning: 'Can cause hypothyroidism' },
        { symptom: 'heart disease', risk: 'medium', warning: 'Can affect heart rhythm' }
      ],
      dosage: 'Adults: 600-1800mg daily (based on blood levels)',
      timing: 'Take with food, maintain consistent timing',
      sideEffects: ['Tremor', 'Increased urination', 'Weight gain', 'Nausea', 'Thyroid problems']
    },
    'valproate': {
      name: 'Valproate (Sodium Valproate)',
      purpose: 'Epilepsy, bipolar disorder, migraine prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticonvulsant and mood stabilizer with multiple therapeutic uses.',
      interactions: [
        { symptom: 'pregnancy', risk: 'high', warning: 'High risk of birth defects; contraindicated in pregnancy' },
        { symptom: 'liver disease', risk: 'high', warning: 'Can cause severe liver toxicity' },
        { symptom: 'bleeding disorders', risk: 'medium', warning: 'Can affect platelet function' },
        { symptom: 'pancreatitis', risk: 'medium', warning: 'Can cause pancreatitis' }
      ],
      dosage: 'Adults: 500-2000mg daily in divided doses',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['Weight gain', 'Hair loss', 'Tremor', 'Nausea', 'Liver toxicity']
    },
    'carbamazepine': {
      name: 'Carbamazepine',
      purpose: 'Epilepsy, trigeminal neuralgia, bipolar disorder',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticonvulsant with mood stabilizing properties.',
      interactions: [
        { symptom: 'blood disorders', risk: 'high', warning: 'Can cause dangerous blood cell reduction' },
        { symptom: 'liver disease', risk: 'high', warning: 'Monitor liver function; can cause hepatotoxicity' },
        { symptom: 'heart block', risk: 'high', warning: 'Contraindicated in heart block' },
        { symptom: 'asian ancestry', risk: 'high', warning: 'Genetic testing recommended for severe skin reactions' }
      ],
      dosage: 'Adults: 200-1200mg daily in divided doses',
      timing: 'Take with food to improve absorption',
      sideEffects: ['Dizziness', 'Drowsiness', 'Nausea', 'Blurred vision', 'Skin rash']
    },
    'phenytoin': {
      name: 'Phenytoin',
      purpose: 'Epilepsy, seizure prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Classic anticonvulsant requiring careful monitoring.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Altered metabolism in liver disease' },
        { symptom: 'heart disease', risk: 'medium', warning: 'Can affect heart rhythm' },
        { symptom: 'pregnancy', risk: 'high', warning: 'Can cause birth defects' },
        { symptom: 'osteoporosis', risk: 'medium', warning: 'Long-term use affects bone density' }
      ],
      dosage: 'Adults: 300-400mg daily',
      timing: 'Take with food, maintain consistent timing',
      sideEffects: ['Gum overgrowth', 'Hirsutism', 'Dizziness', 'Confusion', 'Skin rash']
    },
    'levetiracetam': {
      name: 'Levetiracetam',
      purpose: 'Epilepsy, seizure control',
      status: 'Approved',
      statusColor: 'green',
      details: 'Modern anticonvulsant with fewer drug interactions.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment required in kidney disease' },
        { symptom: 'depression', risk: 'medium', warning: 'May worsen mood and cause behavioral changes' }
      ],
      dosage: 'Adults: 1000-3000mg daily in divided doses',
      timing: 'Can be taken with or without food',
      sideEffects: ['Drowsiness', 'Dizziness', 'Behavioral changes', 'Fatigue', 'Coordination problems']
    },
    'morphine': {
      name: 'Morphine',
      purpose: 'Severe pain management',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Opioid analgesic for severe pain. Controlled substance with high abuse potential.',
      interactions: [
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause fatal respiratory depression' },
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' },
        { symptom: 'liver disease', risk: 'high', warning: 'Increased risk of toxicity' },
        { symptom: 'head injury', risk: 'high', warning: 'Can mask neurological symptoms' }
      ],
      dosage: 'Adults: Individualized based on pain severity',
      timing: 'Take as prescribed, do not exceed recommended dose',
      sideEffects: ['Respiratory depression', 'Constipation', 'Nausea', 'Drowsiness', 'Dependence']
    },
    'fentanyl': {
      name: 'Fentanyl',
      purpose: 'Severe chronic pain, breakthrough cancer pain',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Potent opioid for severe pain. Extremely high abuse potential.',
      interactions: [
        { symptom: 'respiratory problems', risk: 'high', warning: 'Extremely high risk of fatal respiratory depression' },
        { symptom: 'alcohol use', risk: 'high', warning: 'Fatal interaction with alcohol' },
        { symptom: 'liver disease', risk: 'high', warning: 'Significantly increased toxicity risk' }
      ],
      dosage: 'Adults: Highly individualized, patch or lozenge form',
      timing: 'Strict adherence to prescribed schedule',
      sideEffects: ['Respiratory depression', 'Extreme drowsiness', 'Confusion', 'Dependence', 'Death risk']
    },
    'codeine': {
      name: 'Codeine',
      purpose: 'Mild to moderate pain, cough suppression',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Opioid analgesic and antitussive. Controlled substance.',
      interactions: [
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause respiratory depression' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Altered metabolism in liver disease' },
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' }
      ],
      dosage: 'Adults: 15-60mg every 4-6 hours',
      timing: 'Take with food to reduce nausea',
      sideEffects: ['Drowsiness', 'Constipation', 'Nausea', 'Dizziness', 'Dependence potential']
    },
    'diazepam': {
      name: 'Diazepam',
      purpose: 'Anxiety, muscle spasms, seizures, alcohol withdrawal',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Long-acting benzodiazepine. Controlled substance with addiction potential.',
      interactions: [
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' },
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause respiratory depression' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Prolonged effects in liver disease' },
        { symptom: 'elderly', risk: 'high', warning: 'Increased fall risk and confusion' }
      ],
      dosage: 'Adults: 2-10mg 2-4 times daily',
      timing: 'Take as prescribed, avoid sudden discontinuation',
      sideEffects: ['Drowsiness', 'Confusion', 'Memory problems', 'Dependence', 'Withdrawal symptoms']
    },
    'clonazepam': {
      name: 'Clonazepam',
      purpose: 'Panic disorder, seizures, anxiety',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Long-acting benzodiazepine for anxiety and seizure control.',
      interactions: [
        { symptom: 'alcohol use', risk: 'high', warning: 'Dangerous interaction with alcohol' },
        { symptom: 'respiratory problems', risk: 'high', warning: 'Can cause respiratory depression' },
        { symptom: 'depression', risk: 'medium', warning: 'May worsen depression and suicidal thoughts' }
      ],
      dosage: 'Adults: 0.5-4mg daily in divided doses',
      timing: 'Take as prescribed, gradual tapering needed to discontinue',
      sideEffects: ['Sedation', 'Dizziness', 'Memory impairment', 'Dependence', 'Withdrawal']
    },
    'methylphenidate': {
      name: 'Methylphenidate',
      purpose: 'ADHD, narcolepsy',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'CNS stimulant for attention disorders. Controlled substance.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Can cause dangerous heart rhythm changes' },
        { symptom: 'high blood pressure', risk: 'high', warning: 'Can significantly increase blood pressure' },
        { symptom: 'glaucoma', risk: 'medium', warning: 'May worsen glaucoma' },
        { symptom: 'tics', risk: 'medium', warning: 'Can worsen tics and Tourette syndrome' }
      ],
      dosage: 'Adults: 10-60mg daily in divided doses',
      timing: 'Take with meals, avoid late afternoon doses',
      sideEffects: ['Insomnia', 'Decreased appetite', 'Nervousness', 'Headache', 'Growth suppression']
    },
    'dextroamphetamine': {
      name: 'Dextroamphetamine',
      purpose: 'ADHD, narcolepsy',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'CNS stimulant with high abuse potential. Controlled substance.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Can cause heart attack and stroke' },
        { symptom: 'high blood pressure', risk: 'high', warning: 'Dangerous blood pressure elevation' },
        { symptom: 'glaucoma', risk: 'medium', warning: 'May increase eye pressure' },
        { symptom: 'hyperthyroidism', risk: 'high', warning: 'Contraindicated in hyperthyroidism' }
      ],
      dosage: 'Adults: 5-40mg daily in divided doses',
      timing: 'Take early in day to avoid insomnia',
      sideEffects: ['Insomnia', 'Loss of appetite', 'Weight loss', 'Irritability', 'Addiction potential']
    },
    'modafinil': {
      name: 'Modafinil',
      purpose: 'Narcolepsy, shift work sleep disorder',
      status: 'Restricted',
      statusColor: 'amber',
      details: 'Wakefulness-promoting agent. Controlled substance.',
      interactions: [
        { symptom: 'heart disease', risk: 'medium', warning: 'Can affect heart rate and blood pressure' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose adjustment needed in liver disease' },
        { symptom: 'psychiatric disorders', risk: 'medium', warning: 'May worsen anxiety and mania' }
      ],
      dosage: 'Adults: 100-400mg daily',
      timing: 'Take in morning to avoid sleep interference',
      sideEffects: ['Headache', 'Nausea', 'Nervousness', 'Dizziness', 'Insomnia']
    },
    'sumatriptan': {
      name: 'Sumatriptan',
      purpose: 'Migraine headaches, cluster headaches',
      status: 'Approved',
      statusColor: 'green',
      details: 'Triptan medication for acute migraine treatment.',
      interactions: [
        { symptom: 'heart disease', risk: 'high', warning: 'Can cause coronary artery spasm' },
        { symptom: 'stroke history', risk: 'high', warning: 'Contraindicated in stroke history' },
        { symptom: 'uncontrolled hypertension', risk: 'high', warning: 'Contraindicated in severe hypertension' },
        { symptom: 'basilar migraine', risk: 'high', warning: 'Contraindicated in basilar migraine' }
      ],
      dosage: 'Adults: 25-100mg at migraine onset, max 200mg/day',
      timing: 'Take at first sign of migraine',
      sideEffects: ['Chest tightness', 'Dizziness', 'Drowsiness', 'Nausea', 'Injection site reactions']
    },
    'topiramate': {
      name: 'Topiramate',
      purpose: 'Epilepsy, migraine prevention, weight loss',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anticonvulsant also used for migraine prevention.',
      interactions: [
        { symptom: 'kidney stones', risk: 'high', warning: 'Significantly increases kidney stone risk' },
        { symptom: 'glaucoma', risk: 'high', warning: 'Can cause acute angle-closure glaucoma' },
        { symptom: 'pregnancy', risk: 'high', warning: 'Increased risk of birth defects' },
        { symptom: 'metabolic acidosis', risk: 'medium', warning: 'Can cause dangerous acid buildup' }
      ],
      dosage: 'Adults: 25-400mg daily in divided doses',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['Weight loss', 'Cognitive impairment', 'Tingling', 'Kidney stones', 'Mood changes']
    },
    'propranolol': {
      name: 'Propranolol',
      purpose: 'Hypertension, angina, migraine prevention, anxiety',
      status: 'Approved',
      statusColor: 'green',
      details: 'Non-selective beta-blocker with multiple therapeutic uses.',
      interactions: [
        { symptom: 'asthma', risk: 'high', warning: 'Contraindicated in asthma - can cause severe bronchospasm' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May mask hypoglycemia symptoms' },
        { symptom: 'heart block', risk: 'high', warning: 'Contraindicated in heart block' },
        { symptom: 'depression', risk: 'medium', warning: 'May worsen depression' }
      ],
      dosage: 'Adults: 40-320mg daily in divided doses',
      timing: 'Take with food, same times daily',
      sideEffects: ['Fatigue', 'Cold extremities', 'Dizziness', 'Depression', 'Slow heart rate']
    },
    'atenolol': {
      name: 'Atenolol',
      purpose: 'Hypertension, angina, post-MI protection',
      status: 'Approved',
      statusColor: 'green',
      details: 'Selective beta-1 blocker for cardiovascular conditions.',
      interactions: [
        { symptom: 'asthma', risk: 'medium', warning: 'Use with caution in asthma' },
        { symptom: 'diabetes', risk: 'medium', warning: 'May mask hypoglycemia symptoms' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment needed in kidney disease' }
      ],
      dosage: 'Adults: 25-100mg daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Fatigue', 'Dizziness', 'Cold hands/feet', 'Slow heart rate', 'Depression']
    },
    'nifedipine': {
      name: 'Nifedipine',
      purpose: 'Hypertension, angina',
      status: 'Approved',
      statusColor: 'green',
      details: 'Calcium channel blocker for blood pressure and chest pain.',
      interactions: [
        { symptom: 'heart failure', risk: 'medium', warning: 'May worsen heart failure' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose adjustment needed in liver disease' },
        { symptom: 'grapefruit consumption', risk: 'medium', warning: 'Grapefruit increases drug levels' }
      ],
      dosage: 'Adults: 30-90mg daily (extended-release)',
      timing: 'Take with food, swallow whole',
      sideEffects: ['Ankle swelling', 'Flushing', 'Headache', 'Dizziness', 'Palpitations']
    },
    'diltiazem': {
      name: 'Diltiazem',
      purpose: 'Hypertension, angina, atrial fibrillation',
      status: 'Approved',
      statusColor: 'green',
      details: 'Calcium channel blocker affecting heart rate and blood pressure.',
      interactions: [
        { symptom: 'heart block', risk: 'high', warning: 'Contraindicated in severe heart block' },
        { symptom: 'heart failure', risk: 'medium', warning: 'Use with caution in heart failure' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Monitor liver function' }
      ],
      dosage: 'Adults: 120-480mg daily',
      timing: 'Take with food, same time daily',
      sideEffects: ['Dizziness', 'Headache', 'Ankle swelling', 'Constipation', 'Fatigue']
    },
    'verapamil': {
      name: 'Verapamil',
      purpose: 'Hypertension, angina, arrhythmias, migraine prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Calcium channel blocker with anti-arrhythmic properties.',
      interactions: [
        { symptom: 'heart block', risk: 'high', warning: 'Contraindicated in heart block' },
        { symptom: 'heart failure', risk: 'high', warning: 'Can worsen heart failure' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Dose adjustment needed' }
      ],
      dosage: 'Adults: 80-480mg daily in divided doses',
      timing: 'Take with food to improve absorption',
      sideEffects: ['Constipation', 'Dizziness', 'Headache', 'Ankle swelling', 'Fatigue']
    },
    'isosorbide': {
      name: 'Isosorbide Mononitrate',
      purpose: 'Angina prevention, heart failure',
      status: 'Approved',
      statusColor: 'green',
      details: 'Long-acting nitrate for chest pain prevention.',
      interactions: [
        { symptom: 'erectile dysfunction drugs', risk: 'high', warning: 'Dangerous blood pressure drop with ED medications' },
        { symptom: 'low blood pressure', risk: 'high', warning: 'Can cause severe hypotension' },
        { symptom: 'head injury', risk: 'medium', warning: 'May increase intracranial pressure' }
      ],
      dosage: 'Adults: 20-120mg daily',
      timing: 'Take on empty stomach, maintain nitrate-free interval',
      sideEffects: ['Headache', 'Dizziness', 'Flushing', 'Low blood pressure', 'Tolerance']
    },
    'nitroglycerin': {
      name: 'Nitroglycerin',
      purpose: 'Acute angina, chest pain relief',
      status: 'Approved',
      statusColor: 'green',
      details: 'Fast-acting nitrate for acute chest pain episodes.',
      interactions: [
        { symptom: 'erectile dysfunction drugs', risk: 'high', warning: 'Life-threatening blood pressure drop' },
        { symptom: 'low blood pressure', risk: 'high', warning: 'Can cause dangerous hypotension' },
        { symptom: 'head trauma', risk: 'medium', warning: 'May worsen intracranial pressure' }
      ],
      dosage: 'Adults: 0.3-0.6mg sublingual as needed',
      timing: 'Use at first sign of chest pain, may repeat every 5 minutes',
      sideEffects: ['Severe headache', 'Dizziness', 'Flushing', 'Rapid heart rate', 'Low blood pressure']
    },
    'glipizide': {
      name: 'Glipizide',
      purpose: 'Type 2 diabetes, blood sugar control',
      status: 'Approved',
      statusColor: 'green',
      details: 'Sulfonylurea that stimulates insulin release from pancreas.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Increased risk of prolonged hypoglycemia' },
        { symptom: 'liver disease', risk: 'high', warning: 'Increased hypoglycemia risk' },
        { symptom: 'alcohol use', risk: 'medium', warning: 'Alcohol can cause severe hypoglycemia' },
        { symptom: 'elderly', risk: 'medium', warning: 'Higher risk of hypoglycemia in elderly' }
      ],
      dosage: 'Adults: 2.5-40mg daily in divided doses',
      timing: 'Take 30 minutes before meals',
      sideEffects: ['Hypoglycemia', 'Weight gain', 'Nausea', 'Dizziness', 'Skin rash']
    },
    'glyburide': {
      name: 'Glyburide',
      purpose: 'Type 2 diabetes management',
      status: 'Approved',
      statusColor: 'green',
      details: 'Long-acting sulfonylurea for diabetes control.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Contraindicated in severe kidney disease' },
        { symptom: 'liver disease', risk: 'high', warning: 'Increased risk of severe hypoglycemia' },
        { symptom: 'elderly', risk: 'high', warning: 'Higher risk of prolonged hypoglycemia' }
      ],
      dosage: 'Adults: 1.25-20mg daily with breakfast',
      timing: 'Take with first meal of the day',
      sideEffects: ['Hypoglycemia', 'Weight gain', 'Nausea', 'Heartburn', 'Allergic reactions']
    },
    'pioglitazone': {
      name: 'Pioglitazone',
      purpose: 'Type 2 diabetes, insulin resistance',
      status: 'Approved',
      statusColor: 'green',
      details: 'Thiazolidinedione that improves insulin sensitivity.',
      interactions: [
        { symptom: 'heart failure', risk: 'high', warning: 'Contraindicated in heart failure - causes fluid retention' },
        { symptom: 'liver disease', risk: 'high', warning: 'Monitor liver function; can cause liver injury' },
        { symptom: 'bladder cancer', risk: 'medium', warning: 'May increase bladder cancer risk' },
        { symptom: 'osteoporosis', risk: 'medium', warning: 'Increases fracture risk in women' }
      ],
      dosage: 'Adults: 15-45mg once daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Weight gain', 'Fluid retention', 'Upper respiratory infection', 'Headache', 'Muscle pain']
    },
    'sitagliptin': {
      name: 'Sitagliptin',
      purpose: 'Type 2 diabetes, blood sugar control',
      status: 'Approved',
      statusColor: 'green',
      details: 'DPP-4 inhibitor that helps regulate blood sugar levels.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment required in kidney disease' },
        { symptom: 'pancreatitis', risk: 'medium', warning: 'May increase risk of pancreatitis' },
        { symptom: 'heart failure', risk: 'medium', warning: 'Monitor for heart failure symptoms' }
      ],
      dosage: 'Adults: 100mg once daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Upper respiratory infection', 'Headache', 'Nausea', 'Diarrhea', 'Joint pain']
    },
    'liraglutide': {
      name: 'Liraglutide',
      purpose: 'Type 2 diabetes, weight management',
      status: 'Approved',
      statusColor: 'green',
      details: 'GLP-1 receptor agonist for diabetes and weight control.',
      interactions: [
        { symptom: 'pancreatitis', risk: 'high', warning: 'Contraindicated in pancreatitis history' },
        { symptom: 'thyroid cancer', risk: 'medium', warning: 'May increase thyroid cancer risk' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Use with caution in kidney disease' },
        { symptom: 'gastroparesis', risk: 'medium', warning: 'Slows gastric emptying' }
      ],
      dosage: 'Adults: 0.6-1.8mg daily subcutaneous injection',
      timing: 'Inject at same time daily, with or without food',
      sideEffects: ['Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Injection site reactions']
    },
    'empagliflozin': {
      name: 'Empagliflozin',
      purpose: 'Type 2 diabetes, heart failure, kidney protection',
      status: 'Approved',
      statusColor: 'green',
      details: 'SGLT2 inhibitor with cardiovascular and kidney benefits.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Less effective in severe kidney disease' },
        { symptom: 'dehydration', risk: 'high', warning: 'Increases risk of dehydration and ketoacidosis' },
        { symptom: 'genital infections', risk: 'medium', warning: 'Increases risk of genital yeast infections' },
        { symptom: 'urinary tract infections', risk: 'medium', warning: 'May increase UTI risk' }
      ],
      dosage: 'Adults: 10-25mg once daily',
      timing: 'Take in morning with or without food',
      sideEffects: ['Genital infections', 'Urinary tract infections', 'Increased urination', 'Dehydration', 'Ketoacidosis']
    },
    'allopurinol': {
      name: 'Allopurinol',
      purpose: 'Gout prevention, kidney stones, high uric acid',
      status: 'Approved',
      statusColor: 'green',
      details: 'Xanthine oxidase inhibitor for uric acid reduction.',
      interactions: [
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment required in kidney disease' },
        { symptom: 'skin rash', risk: 'high', warning: 'Can cause severe, life-threatening skin reactions' },
        { symptom: 'warfarin use', risk: 'medium', warning: 'May increase warfarin effect' },
        { symptom: 'azathioprine use', risk: 'high', warning: 'Dangerous interaction with azathioprine' }
      ],
      dosage: 'Adults: 100-800mg daily',
      timing: 'Take with food and plenty of water',
      sideEffects: ['Skin rash', 'Nausea', 'Diarrhea', 'Drowsiness', 'Liver enzyme elevation']
    },
    'colchicine': {
      name: 'Colchicine',
      purpose: 'Acute gout attacks, gout prevention',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anti-inflammatory specifically for gout and familial Mediterranean fever.',
      interactions: [
        { symptom: 'kidney disease', risk: 'high', warning: 'Dose adjustment required; can cause toxicity' },
        { symptom: 'liver disease', risk: 'high', warning: 'Increased risk of toxicity in liver disease' },
        { symptom: 'elderly', risk: 'medium', warning: 'Higher risk of toxicity in elderly patients' }
      ],
      dosage: 'Adults: 0.6mg 1-2 times daily for prevention; higher doses for acute attacks',
      timing: 'Take with or without food',
      sideEffects: ['Diarrhea', 'Nausea', 'Vomiting', 'Abdominal pain', 'Muscle weakness']
    },
    'probenecid': {
      name: 'Probenecid',
      purpose: 'Gout prevention, increase antibiotic levels',
      status: 'Approved',
      statusColor: 'green',
      details: 'Uricosuric agent that increases uric acid excretion.',
      interactions: [
        { symptom: 'kidney stones', risk: 'high', warning: 'Can worsen kidney stone formation' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Less effective in kidney disease' },
        { symptom: 'aspirin use', risk: 'medium', warning: 'Aspirin reduces probenecid effectiveness' }
      ],
      dosage: 'Adults: 250-500mg twice daily',
      timing: 'Take with food and plenty of water',
      sideEffects: ['Headache', 'Dizziness', 'Nausea', 'Vomiting', 'Kidney stones']
    },
    'febuxostat': {
      name: 'Febuxostat',
      purpose: 'Chronic gout management, hyperuricemia',
      status: 'Approved',
      statusColor: 'green',
      details: 'Selective xanthine oxidase inhibitor for uric acid reduction.',
      interactions: [
        { symptom: 'heart disease', risk: 'medium', warning: 'May increase cardiovascular risk' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Monitor liver function during treatment' },
        { symptom: 'azathioprine use', risk: 'high', warning: 'Contraindicated with azathioprine' }
      ],
      dosage: 'Adults: 40-80mg once daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Liver enzyme elevation', 'Nausea', 'Joint pain', 'Rash', 'Diarrhea']
    },
    'hydroxychloroquine': {
      name: 'Hydroxychloroquine',
      purpose: 'Malaria prevention, lupus, rheumatoid arthritis',
      status: 'Approved',
      statusColor: 'green',
      details: 'Antimalarial also used for autoimmune conditions.',
      interactions: [
        { symptom: 'eye problems', risk: 'high', warning: 'Can cause irreversible retinal damage' },
        { symptom: 'heart rhythm problems', risk: 'medium', warning: 'May cause QT prolongation' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Use with caution in liver disease' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Dose adjustment may be needed' }
      ],
      dosage: 'Adults: 200-400mg daily',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['Nausea', 'Diarrhea', 'Headache', 'Dizziness', 'Retinal toxicity']
    },
    'methotrexate': {
      name: 'Methotrexate',
      purpose: 'Rheumatoid arthritis, psoriasis, cancer',
      status: 'Approved',
      statusColor: 'green',
      details: 'Immunosuppressant and chemotherapy agent requiring careful monitoring.',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Contraindicated in liver disease - causes hepatotoxicity' },
        { symptom: 'kidney disease', risk: 'high', warning: 'Increased toxicity risk in kidney disease' },
        { symptom: 'infections', risk: 'high', warning: 'Suppresses immune system' },
        { symptom: 'pregnancy', risk: 'high', warning: 'Contraindicated in pregnancy - teratogenic' }
      ],
      dosage: 'Adults: 7.5-25mg weekly',
      timing: 'Take once weekly, same day each week',
      sideEffects: ['Nausea', 'Fatigue', 'Mouth sores', 'Hair loss', 'Liver toxicity', 'Bone marrow suppression']
    },
    'sulfasalazine': {
      name: 'Sulfasalazine',
      purpose: 'Rheumatoid arthritis, inflammatory bowel disease',
      status: 'Approved',
      statusColor: 'green',
      details: 'Anti-inflammatory for autoimmune and inflammatory conditions.',
      interactions: [
        { symptom: 'sulfa allergy', risk: 'high', warning: 'Contraindicated in sulfonamide allergy' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Monitor kidney function' },
        { symptom: 'liver disease', risk: 'medium', warning: 'Monitor liver function' },
        { symptom: 'blood disorders', risk: 'medium', warning: 'Can cause blood cell reduction' }
      ],
      dosage: 'Adults: 1-3g daily in divided doses',
      timing: 'Take with food to reduce stomach upset',
      sideEffects: ['Nausea', 'Headache', 'Dizziness', 'Orange discoloration of urine', 'Rash']
    },
    'leflunomide': {
      name: 'Leflunomide',
      purpose: 'Rheumatoid arthritis, psoriatic arthritis',
      status: 'Approved',
      statusColor: 'green',
      details: 'Disease-modifying antirheumatic drug (DMARD).',
      interactions: [
        { symptom: 'liver disease', risk: 'high', warning: 'Contraindicated in liver disease' },
        { symptom: 'pregnancy', risk: 'high', warning: 'Contraindicated in pregnancy - teratogenic' },
        { symptom: 'infections', risk: 'high', warning: 'Increases infection risk' },
        { symptom: 'blood disorders', risk: 'medium', warning: 'Monitor blood counts' }
      ],
      dosage: 'Adults: 10-20mg daily',
      timing: 'Can be taken with or without food',
      sideEffects: ['Diarrhea', 'Nausea', 'Hair loss', 'Rash', 'Liver enzyme elevation']
    },
    'etanercept': {
      name: 'Etanercept',
      purpose: 'Rheumatoid arthritis, psoriasis, ankylosing spondylitis',
      status: 'Approved',
      statusColor: 'green',
      details: 'TNF inhibitor biologic for autoimmune conditions.',
      interactions: [
        { symptom: 'infections', risk: 'high', warning: 'Significantly increases serious infection risk' },
        { symptom: 'tuberculosis', risk: 'high', warning: 'Screen for TB before starting treatment' },
        { symptom: 'cancer history', risk: 'medium', warning: 'May increase cancer risk' },
        { symptom: 'heart failure', risk: 'medium', warning: 'May worsen heart failure' }
      ],
      dosage: 'Adults: 50mg weekly subcutaneous injection',
      timing: 'Inject same day each week, rotate injection sites',
      sideEffects: ['Injection site reactions', 'Upper respiratory infections', 'Headache', 'Rash']
    },
    'adalimumab': {
      name: 'Adalimumab',
      purpose: 'Rheumatoid arthritis, Crohn\'s disease, psoriasis',
      status: 'Approved',
      statusColor: 'green',
      details: 'TNF inhibitor biologic for various autoimmune conditions.',
      interactions: [
        { symptom: 'infections', risk: 'high', warning: 'Significantly increases serious infection risk' },
        { symptom: 'tuberculosis', risk: 'high', warning: 'Screen for latent TB before treatment' },
        { symptom: 'hepatitis b', risk: 'high', warning: 'Can reactivate hepatitis B' },
        { symptom: 'multiple sclerosis', risk: 'high', warning: 'May worsen neurological conditions' }
      ],
      dosage: 'Adults: 40mg every other week subcutaneous injection',
      timing: 'Inject every 2 weeks, same day of week',
      sideEffects: ['Injection site reactions', 'Upper respiratory infections', 'Headache', 'Rash']
    },
    'infliximab': {
      name: 'Infliximab',
      purpose: 'Rheumatoid arthritis, Crohn\'s disease, ulcerative colitis',
      status: 'Approved',
      statusColor: 'green',
      details: 'TNF inhibitor biologic given by IV infusion.',
      interactions: [
        { symptom: 'infections', risk: 'high', warning: 'High risk of serious infections' },
        { symptom: 'tuberculosis', risk: 'high', warning: 'Screen for TB; can cause disseminated TB' },
        { symptom: 'heart failure', risk: 'high', warning: 'Contraindicated in moderate-severe heart failure' },
        { symptom: 'hepatitis b', risk: 'high', warning: 'Can cause hepatitis B reactivation' }
      ],
      dosage: 'Adults: 3-10mg/kg IV infusion at weeks 0, 2, 6, then every 8 weeks',
      timing: 'Hospital/clinic administration required',
      sideEffects: ['Infusion reactions', 'Upper respiratory infections', 'Headache', 'Nausea']
    },
    'rituximab': {
      name: 'Rituximab',
      purpose: 'Rheumatoid arthritis, lymphoma, autoimmune conditions',
      status: 'Approved',
      statusColor: 'green',
      details: 'Monoclonal antibody targeting B-cells.',
      interactions: [
        { symptom: 'infections', risk: 'high', warning: 'Severe immunosuppression and infection risk' },
        { symptom: 'hepatitis b', risk: 'high', warning: 'Can cause fatal hepatitis B reactivation' },
        { symptom: 'heart disease', risk: 'medium', warning: 'Can cause cardiac arrhythmias during infusion' },
        { symptom: 'kidney disease', risk: 'medium', warning: 'Monitor kidney function' }
      ],
      dosage: 'Adults: 375mg/m² IV weekly x 4 doses or 1000mg IV x 2 doses',
      timing: 'Hospital administration with premedication required',
      sideEffects: ['Infusion reactions', 'Fatigue', 'Nausea', 'Infections', 'Progressive multifocal leukoencephalopathy']
    }
  };

  const analyzeDrug = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const drugKey = drugName.toLowerCase().trim();
    const drugInfo = drugDatabase[drugKey as keyof typeof drugDatabase];
    
    if (drugInfo) {
      // Analyze symptom interactions
      const symptomList = symptoms.toLowerCase().split(',').map(s => s.trim());
      const relevantInteractions = drugInfo.interactions.filter(interaction =>
        symptomList.some(symptom => interaction.symptom.includes(symptom) || symptom.includes(interaction.symptom))
      );
      
      setAnalysis({
        ...drugInfo,
        relevantInteractions,
        searchedSymptoms: symptoms,
        searchedPurpose: purpose
      });
    } else {
      setAnalysis({
        name: drugName,
        status: 'Unknown',
        statusColor: 'gray',
        details: 'Drug information not found in our database. Please consult a healthcare professional.',
        interactions: [],
        relevantInteractions: []
      });
    }
    
    setIsLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="text-green-600" size={20} />;
      case 'Restricted':
        return <AlertTriangle className="text-amber-600" size={20} />;
      case 'Banned':
        return <XCircle className="text-red-600" size={20} />;
      default:
        return <Info className="text-gray-600" size={20} />;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'border-red-200 bg-red-50 text-red-800';
      case 'medium':
        return 'border-amber-200 bg-amber-50 text-amber-800';
      case 'low':
        return 'border-green-200 bg-green-50 text-green-800';
      default:
        return 'border-gray-200 bg-gray-50 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Drug Analysis & Purpose Checker</h2>
        <p className="text-gray-600">Check drug safety status in India, understand contraindications, and get usage guidance</p>
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Drug Name *
            </label>
            <input
              type="text"
              value={drugName}
              onChange={(e) => setDrugName(e.target.value)}
              placeholder="Enter drug name (e.g., Nimesulide, Paracetamol)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Symptoms or Conditions
            </label>
            <input
              type="text"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Enter symptoms separated by commas (e.g., fever, liver disease, headache)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Intended Purpose
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Why do you want to use this medication?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <button
            onClick={analyzeDrug}
            disabled={!drugName || isLoading}
            className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Search size={20} />
                <span>Analyze Drug</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Drug Status */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              {getStatusIcon(analysis.status)}
              <h3 className="text-2xl font-bold text-gray-900">{analysis.name}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                analysis.statusColor === 'green' ? 'bg-green-100 text-green-800' :
                analysis.statusColor === 'amber' ? 'bg-amber-100 text-amber-800' :
                analysis.statusColor === 'red' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {analysis.status}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Purpose</h4>
                <p className="text-gray-600">{analysis.purpose}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Status Details</h4>
                <p className="text-gray-600">{analysis.details}</p>
              </div>
            </div>

            {analysis.dosage && (
              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-2">
                  <Shield className="text-blue-600 mt-1" size={16} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Dosage</h4>
                    <p className="text-gray-600 text-sm">{analysis.dosage}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Clock className="text-blue-600 mt-1" size={16} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Timing</h4>
                    <p className="text-gray-600 text-sm">{analysis.timing}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Symptom Interactions */}
          {analysis.relevantInteractions && analysis.relevantInteractions.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <AlertTriangle className="text-amber-600" size={20} />
                <span>Symptom Interaction Analysis</span>
              </h3>
              
              <div className="space-y-4">
                {analysis.relevantInteractions.map((interaction: any, index: number) => (
                  <div key={index} className={`p-4 border rounded-lg ${getRiskColor(interaction.risk)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold capitalize">{interaction.symptom}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        interaction.risk === 'high' ? 'bg-red-100 text-red-800' :
                        interaction.risk === 'medium' ? 'bg-amber-100 text-amber-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {interaction.risk.toUpperCase()} RISK
                      </span>
                    </div>
                    <p className="text-sm">{interaction.warning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Side Effects */}
          {analysis.sideEffects && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Potential Side Effects</h3>
              <div className="grid md:grid-cols-2 gap-2">
                {analysis.sideEffects.map((effect: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span>{effect}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DrugAnalysis;