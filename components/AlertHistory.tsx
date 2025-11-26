
import React, { useState } from 'react';
import { AlertLog } from '../types';
import { CHART_COLORS } from '../constants';
import { AlertDetailsModal } from './AlertDetailsModal';

interface AlertHistoryProps {
  alerts: AlertLog[];
}

export const AlertHistory: React.FC<AlertHistoryProps> = ({ alerts }) => {
  const [filter, setFilter] = useState('');
  const [selectedAlert, setSelectedAlert] = useState<AlertLog | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const filteredAlerts = alerts.filter(a => 
    a.state.toLowerCase().includes(filter.toLowerCase()) || 
    a.disease.toLowerCase().includes(filter.toLowerCase()) ||
    a.messageEng.toLowerCase().includes(filter.toLowerCase())
  );

  const handleRowClick = (alert: AlertLog) => {
    setSelectedAlert(alert);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
       <AlertDetailsModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          alert={selectedAlert}
       />

       {/* Header & Filter */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">System Alert Logs</h2>
            <p className="text-gray-500 dark:text-gray-400">Complete history of broadcasted warnings and system events.</p>
          </div>
          <div className="relative">
            <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="pl-10 pr-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64 transition-colors"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
       </div>

       {/* Table */}
       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
         <div className="overflow-x-auto">
           <table className="w-full text-sm text-left">
             <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-slate-900 border-b dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4">State/LGA</th>
                  <th className="px-6 py-4">Disease</th>
                  <th className="px-6 py-4">Message</th>
                  <th className="px-6 py-4">Recipients</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
               {filteredAlerts.map(alert => (
                 <tr 
                    key={alert.id} 
                    onClick={() => handleRowClick(alert)}
                    className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer group"
                    title="Click to view full details"
                 >
                   <td className="px-6 py-4 font-mono text-xs text-gray-400 group-hover:text-blue-500 transition-colors">{alert.id.split('-').pop()}</td>
                   <td className="px-6 py-4 text-gray-600 dark:text-gray-300 whitespace-nowrap">{alert.timestamp}</td>
                   <td className="px-6 py-4">
                     <div className="font-medium text-gray-800 dark:text-gray-200">{alert.state}</div>
                     <div className="text-xs text-gray-500">{alert.lga}</div>
                   </td>
                   <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded text-xs font-semibold text-white" style={{ backgroundColor: CHART_COLORS[alert.disease] }}>
                        {alert.disease}
                      </span>
                   </td>
                   <td className="px-6 py-4 max-w-xs truncate text-gray-600 dark:text-gray-300" title={alert.messageEng}>
                     {alert.messageEng}
                   </td>
                   <td className="px-6 py-4 font-mono text-gray-600 dark:text-gray-400">
                     {alert.recipients.toLocaleString()}
                   </td>
                    <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      alert.status === 'Sent' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                      alert.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      <i className={`fa-solid ${alert.status === 'Sent' ? 'fa-check' : alert.status === 'Pending' ? 'fa-clock' : 'fa-xmark'}`}></i>
                      {alert.status}
                    </span>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
         {filteredAlerts.length === 0 && (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No alerts found matching your search.
            </div>
         )}
       </div>
    </div>
  );
};
