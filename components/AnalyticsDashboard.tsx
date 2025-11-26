import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// Mock Data for Analytics
const ROC_DATA = [
  { fpr: 0, tpr_ens: 0, tpr_xgb: 0, tpr_rf: 0 },
  { fpr: 0.1, tpr_ens: 0.85, tpr_xgb: 0.75, tpr_rf: 0.60 },
  { fpr: 0.2, tpr_ens: 0.92, tpr_xgb: 0.85, tpr_rf: 0.75 },
  { fpr: 0.3, tpr_ens: 0.96, tpr_xgb: 0.90, tpr_rf: 0.82 },
  { fpr: 0.4, tpr_ens: 0.98, tpr_xgb: 0.94, tpr_rf: 0.88 },
  { fpr: 0.5, tpr_ens: 0.99, tpr_xgb: 0.96, tpr_rf: 0.92 },
  { fpr: 1, tpr_ens: 1, tpr_xgb: 1, tpr_rf: 1 },
];

const FEATURE_IMPORTANCE = [
  { feature: 'NDVI (Veg. Index)', score: 0.88 },
  { feature: 'Market Price Vol.', score: 0.76 },
  { feature: 'LST (Temp)', score: 0.65 },
  { feature: 'Rainfall (14d)', score: 0.54 },
  { feature: 'Cattle Vol.', score: 0.45 },
  { feature: 'Humidity', score: 0.32 },
  { feature: 'Prev. Outbreaks', score: 0.28 },
];

const MODEL_COMPARISON = [
  { metric: 'Accuracy', Ensemble: 0.95, XGBoost: 0.91, LSTM: 0.89 },
  { metric: 'Precision', Ensemble: 0.93, XGBoost: 0.88, LSTM: 0.85 },
  { metric: 'Recall', Ensemble: 0.96, XGBoost: 0.92, LSTM: 0.94 },
  { metric: 'F1-Score', Ensemble: 0.945, XGBoost: 0.90, LSTM: 0.89 },
];

const TRAINING_LOSS = [
  { epoch: 1, loss: 0.65, val_loss: 0.68 },
  { epoch: 5, loss: 0.45, val_loss: 0.49 },
  { epoch: 10, loss: 0.32, val_loss: 0.38 },
  { epoch: 15, loss: 0.21, val_loss: 0.29 },
  { epoch: 20, loss: 0.15, val_loss: 0.25 },
  { epoch: 25, loss: 0.12, val_loss: 0.24 },
  { epoch: 30, loss: 0.09, val_loss: 0.23 },
];

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Model Performance & Analytics</h2>
          <p className="text-gray-500 dark:text-gray-400">
            Real-time telemetry for <span className="font-mono bg-gray-100 dark:bg-slate-700 px-1 rounded">cattle_ews_ensemble_2025.pkl</span>
          </p>
        </div>
        <div className="flex gap-2">
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold border border-green-200 dark:border-green-800 flex items-center gap-2">
                <i className="fa-solid fa-circle-check"></i> Healthy
            </span>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold border border-blue-200 dark:border-blue-800 flex items-center gap-2">
                <i className="fa-solid fa-clock-rotate-left"></i> Retrained: 06:00 WAT
            </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">AUC-ROC Score</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">0.964</span>
            <span className="text-xs text-green-500 font-medium">+0.02 vs baseline</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-slate-700 h-1.5 rounded-full mt-2">
            <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '96.4%' }}></div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">F1 Score</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">0.945</span>
            <span className="text-xs text-green-500 font-medium">Optimal</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-slate-700 h-1.5 rounded-full mt-2">
             <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '94.5%' }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">Avg. Early Warning</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">19.2</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Days</span>
          </div>
           <p className="text-xs text-gray-400 mt-2">Target: >14 Days</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">Validation Loss</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">0.23</span>
            <span className="text-xs text-green-500 font-medium"><i className="fa-solid fa-arrow-down"></i> Converged</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">Epoch 30/100</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROC Curve */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm h-80 flex flex-col">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-4 shrink-0">ROC Curve: Ensemble vs Base Models</h3>
          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ROC_DATA} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} opacity={0.5} />
                <XAxis dataKey="fpr" label={{ value: 'False Positive Rate', position: 'insideBottomRight', offset: -10, fontSize: 10 }} type="number" domain={[0, 1]} tick={{fontSize: 10}} />
                <YAxis label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', fontSize: 10 }} domain={[0, 1]} tick={{fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} 
                />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Line type="monotone" dataKey="tpr_ens" name="Stacked Ensemble" stroke="#ef4444" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="tpr_xgb" name="XGBoost" stroke="#3b82f6" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="tpr_rf" name="Random Forest" stroke="#22c55e" strokeWidth={2} dot={false} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm h-80 flex flex-col">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-4 shrink-0">Feature Importance (SHAP Values)</h3>
          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={FEATURE_IMPORTANCE} margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis type="number" domain={[0, 1]} hide />
                <YAxis dataKey="feature" type="category" width={100} tick={{fontSize: 11, fill: '#64748b'}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="score" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Comparison Radar */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm h-80 flex flex-col">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-4 shrink-0">Comparative Metrics</h3>
          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={MODEL_COMPARISON} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.5} />
                  <XAxis dataKey="metric" tick={{fontSize: 12}} />
                  <YAxis domain={[0.8, 1]} tick={{fontSize: 12}} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Ensemble" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="XGBoost" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="LSTM" fill="#eab308" radius={[4, 4, 0, 0]} />
               </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Confusion Matrix / Training History */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm h-80 flex flex-col">
            <div className="flex justify-between items-center mb-4 shrink-0">
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">Confusion Matrix (Test Set)</h3>
                <span className="text-xs text-gray-500 dark:text-gray-400">N = 2,450 Samples</span>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-2 min-h-0">
                {/* True Positives */}
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg flex flex-col items-center justify-center p-4 border border-green-100 dark:border-green-900/30">
                    <span className="text-2xl font-bold text-green-700 dark:text-green-400">1,102</span>
                    <span className="text-xs font-semibold text-green-600 dark:text-green-500 uppercase">True Positive</span>
                </div>
                 {/* False Positives */}
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg flex flex-col items-center justify-center p-4 border border-red-100 dark:border-red-900/30">
                    <span className="text-2xl font-bold text-red-700 dark:text-red-400">48</span>
                    <span className="text-xs font-semibold text-red-600 dark:text-red-500 uppercase">False Positive</span>
                </div>
                 {/* False Negatives */}
                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg flex flex-col items-center justify-center p-4 border border-orange-100 dark:border-orange-900/30">
                    <span className="text-2xl font-bold text-orange-700 dark:text-orange-400">35</span>
                    <span className="text-xs font-semibold text-orange-600 dark:text-orange-500 uppercase">False Negative</span>
                </div>
                 {/* True Negatives */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg flex flex-col items-center justify-center p-4 border border-blue-100 dark:border-blue-900/30">
                    <span className="text-2xl font-bold text-blue-700 dark:text-blue-400">1,265</span>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-500 uppercase">True Negative</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};