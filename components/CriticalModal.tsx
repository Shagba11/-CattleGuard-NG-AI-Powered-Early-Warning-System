import React from 'react';
import { StateData, Disease } from '../types';
import { CHART_COLORS } from '../constants';

interface CriticalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeploy: () => void;
  onViewDetails: (state: StateData) => void;
  criticalStates: StateData[];
}

export const CriticalModal: React.FC<CriticalModalProps> = ({ isOpen, onClose, onDeploy, onViewDetails, criticalStates }) => {
  if (!isOpen || criticalStates.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-bounce-in ring-1 ring-white/10">
        <div className="bg-red-600 px-6 py-4 flex justify-between items-center">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <i className="fa-solid fa-triangle-exclamation animate-pulse"></i>
            CRITICAL RISK ALERT
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-gray-700 dark:text-gray-300 mb-4 font-medium">
            The AI model has detected <span className="text-red-600 dark:text-red-500 font-bold">CRITICAL</span> risk levels (>0.75) in the following areas. Immediate veterinary intervention is recommended.
          </p>

          <div className="space-y-3 mb-6">
            {criticalStates.map(state => (
              <div key={state.id} className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-gray-800 dark:text-gray-200">{state.name} State</h4>
                  <p className="text-xs text-red-600 dark:text-red-400 font-medium">
                    Risk: {(state.currentRisk * 100).toFixed(0)}% • {state.dominantDisease}
                  </p>
                </div>
                <button 
                  onClick={() => onViewDetails(state)}
                  className="bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-slate-700 px-3 py-1 rounded text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  View Data
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200 font-medium py-2.5 rounded-lg transition-colors">
              Dismiss
            </button>
            <button 
              onClick={() => {
                onDeploy();
                onClose();
              }} 
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-paper-plane"></i>
              Deploy Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};