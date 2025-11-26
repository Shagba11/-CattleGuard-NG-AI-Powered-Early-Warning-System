import React, { useState, useEffect } from 'react';
import { StateData, Disease, AlertLog } from '../types';
import { generateEpidemiologicalReport, translateToHausa } from '../services/geminiService';
import { CHART_COLORS } from '../constants';

interface AlertPanelProps {
  activeState: StateData | null;
  alerts: AlertLog[];
  onAlertSent: (alert: AlertLog) => void;
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

export const AlertPanel: React.FC<AlertPanelProps> = ({ activeState, alerts, onAlertSent, onShowToast }) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');
  const [hausaMessage, setHausaMessage] = useState('');
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    if (activeState) {
      const fetchInsights = async () => {
        setLoading(true);
        // Simulate data points for AI context
        const rainfall = Math.floor(Math.random() * 50); 
        const priceTrend = Math.random() > 0.5 ? 'Decreasing (Distress Sales)' : 'Stable';
        
        const generatedReport = await generateEpidemiologicalReport(activeState, rainfall, priceTrend);
        setReport(generatedReport);
        
        // Auto-draft a message
        const autoDraft = `WARNING: ${activeState.dominantDisease} risk in ${activeState.name} has reached ${activeState.riskLevel} levels. Increase surveillance immediately.`;
        setDraftMessage(autoDraft);
        setLoading(false);
      };
      fetchInsights();
    }
  }, [activeState]);

  const handleTranslate = async () => {
    if (!draftMessage) return;
    setTranslating(true);
    const hausa = await translateToHausa(draftMessage);
    setHausaMessage(hausa);
    setTranslating(false);
  };

  const handleSend = () => {
    if (!activeState) return;
    
    const newAlert: AlertLog = {
      id: `alert-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      state: activeState.name,
      lga: 'All LGAs', // Simplified for demo
      disease: activeState.dominantDisease,
      recipients: 1520, // Mock count
      messageEng: draftMessage,
      messageHausa: hausaMessage,
      status: 'Sent',
      read: true
    };

    onAlertSent(newAlert);
    onShowToast('SMS Broadcast successfully queued for delivery via Africa\'s Talking API', 'success');
  };

  const handleResend = (alert: AlertLog) => {
    onShowToast(`Resending alert to ${alert.recipients} recipients in ${alert.state}...`, 'success');
    // Logic to actually resend would go here
  };

  const handleDownloadReport = () => {
    if (alerts.length === 0) {
      onShowToast('No alerts available to download.', 'error');
      return;
    }

    const headers = ['ID', 'Timestamp', 'State', 'LGA', 'Disease', 'Status', 'Recipients', 'Message (English)', 'Message (Hausa)'];
    
    // Create CSV content
    const csvContent = [
      headers.join(','),
      ...alerts.map(alert => [
        alert.id,
        alert.timestamp,
        alert.state,
        alert.lga,
        alert.disease,
        alert.status,
        alert.recipients,
        `"${alert.messageEng.replace(/"/g, '""')}"`, // Escape quotes
        `"${alert.messageHausa.replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `CattleGuard_Alerts_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    onShowToast('Alert report downloaded successfully', 'success');
  };

  if (!activeState) {
    return (
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 h-full min-h-[400px]">
        <i className="fa-solid fa-map-location-dot text-4xl mb-4"></i>
        <p>Select a state on the map to view intelligence and manage alerts.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 relative">
      {/* AI Analysis Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 border-l-4 border-l-blue-500 transition-colors">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <i className="fa-solid fa-robot text-blue-500"></i>
            AI Epidemiological Analysis
          </h3>
          <span className="text-xs font-mono bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded text-gray-600 dark:text-gray-300">Model: cattle_ews_ensemble_2025</span>
        </div>
        
        {loading ? (
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-5/6"></div>
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{report}</p>
        )}
      </div>

      {/* Broadcast System */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
           <i className="fa-solid fa-tower-broadcast text-red-500"></i>
           Broadcast Alert ({activeState.name})
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">English Message</label>
            <textarea
              className="w-full p-3 border border-gray-200 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-900 text-gray-800 dark:text-white"
              rows={2}
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
             <button 
                onClick={handleTranslate}
                disabled={translating || !draftMessage}
                className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:text-blue-700 dark:hover:text-blue-300 disabled:opacity-50 flex items-center gap-2"
             >
                {translating ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-language"></i>}
                Translate to Hausa
             </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Hausa Translation (Preview)</label>
            <div className="w-full p-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg text-sm text-gray-600 dark:text-gray-300 min-h-[60px]">
              {hausaMessage || <span className="text-gray-400 italic">Translation will appear here...</span>}
            </div>
          </div>

          <button 
            onClick={handleSend}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-paper-plane"></i>
            Send Broadcast SMS
          </button>
        </div>
      </div>

      {/* Alert Log */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Recent Alert Log</h3>
            <button 
              onClick={handleDownloadReport}
              className="text-xs flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200 rounded-md transition-colors"
            >
              <i className="fa-solid fa-download"></i> Download Report
            </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Disease</th>
                <th className="px-4 py-3">Recipients</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
              {alerts.slice(0, 5).map(alert => (
                <tr key={alert.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300 whitespace-nowrap">{alert.timestamp.split(' ')[1]}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs font-semibold text-white" style={{ backgroundColor: CHART_COLORS[alert.disease] }}>
                      {alert.disease}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-gray-600 dark:text-gray-400">{alert.recipients}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      alert.status === 'Sent' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                      alert.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button 
                      onClick={() => handleResend(alert)}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-xs font-medium"
                    >
                      Resend
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};