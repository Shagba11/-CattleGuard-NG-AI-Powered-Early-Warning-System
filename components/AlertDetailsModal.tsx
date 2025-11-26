
import React from 'react';
import { AlertLog } from '../types';
import { CHART_COLORS } from '../constants';

interface AlertDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  alert: AlertLog | null;
}

export const AlertDetailsModal: React.FC<AlertDetailsModalProps> = ({ isOpen, onClose, alert }) => {
  if (!isOpen || !alert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
          <div>
             <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <i className="fa-solid fa-circle-info text-blue-500"></i> Alert Details
             </h2>
             <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-0.5">ID: {alert.id}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-6 space-y-6">
           {/* Key Metrics Grid */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700">
                 <p className="text-[10px] uppercase text-gray-500 dark:text-gray-400 font-semibold mb-1">Status</p>
                 <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium ${
                      alert.status === 'Sent' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                      alert.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      <i className={`fa-solid ${alert.status === 'Sent' ? 'fa-check' : alert.status === 'Pending' ? 'fa-clock' : 'fa-xmark'}`}></i>
                      {alert.status}
                 </span>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700">
                 <p className="text-[10px] uppercase text-gray-500 dark:text-gray-400 font-semibold mb-1">Disease</p>
                 <span className="px-2 py-1 rounded text-xs font-semibold text-white inline-block" style={{ backgroundColor: CHART_COLORS[alert.disease] }}>
                    {alert.disease}
                 </span>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700">
                 <p className="text-[10px] uppercase text-gray-500 dark:text-gray-400 font-semibold mb-1">Time Sent</p>
                 <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{alert.timestamp.split(' ')[1]}</p>
                 <p className="text-[10px] text-gray-400">{alert.timestamp.split(' ')[0]}</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700">
                 <p className="text-[10px] uppercase text-gray-500 dark:text-gray-400 font-semibold mb-1">Recipients</p>
                 <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{alert.recipients.toLocaleString()}</p>
              </div>
           </div>

           {/* Location Info */}
           <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-200">
                 <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                 <p className="text-xs text-blue-800 dark:text-blue-300 font-medium">Target Location</p>
                 <p className="text-sm font-bold text-gray-800 dark:text-white">{alert.state} State <span className="text-gray-400 mx-1">•</span> {alert.lga}</p>
              </div>
           </div>

           {/* Messages */}
           <div className="space-y-4">
              <div>
                 <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2">Message (English)</h3>
                 <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {alert.messageEng}
                 </div>
              </div>
              
              <div>
                 <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2">Message (Hausa Translation)</h3>
                 <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-slate-700 text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium italic">
                    {alert.messageHausa}
                 </div>
              </div>
           </div>
        </div>

        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end">
           <button onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-800 dark:text-white rounded-lg font-medium transition-colors">
             Close Details
           </button>
        </div>
      </div>
    </div>
  );
};
