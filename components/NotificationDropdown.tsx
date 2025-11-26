import React, { useState } from 'react';
import { AlertLog } from '../types';
import { CHART_COLORS } from '../constants';

interface NotificationDropdownProps {
  isOpen: boolean;
  alerts: AlertLog[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onViewLogs: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ isOpen, alerts, onClose, onMarkAllRead, onDismiss, onViewLogs }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'critical'>('all');

  if (!isOpen) return null;

  const filteredAlerts = alerts.filter(alert => {
    if (activeTab === 'unread') return !alert.read;
    if (activeTab === 'critical') return alert.messageEng.toUpperCase().includes('CRITICAL') || alert.messageEng.toUpperCase().includes('EMERGENCY');
    return true;
  });

  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 z-50 overflow-hidden ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-slate-900 px-4 py-3 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <div className="flex items-center gap-2">
             <h3 className="font-semibold text-gray-700 dark:text-gray-200 text-sm">Notifications</h3>
             <span className="bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-400 text-[10px] px-1.5 py-0.5 rounded-md font-mono">{alerts.filter(a => !a.read).length} new</span>
        </div>
        <div className="flex items-center gap-3">
            <button 
            onClick={onMarkAllRead} 
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-xs font-medium"
            >
            Mark all read
            </button>
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <i className="fa-solid fa-gear text-sm"></i>
            </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex border-b border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800">
        <button 
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === 'all' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
            All
        </button>
        <button 
            onClick={() => setActiveTab('unread')}
            className={`flex-1 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === 'unread' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
            Unread
        </button>
         <button 
            onClick={() => setActiveTab('critical')}
            className={`flex-1 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === 'critical' ? 'border-red-500 text-red-600 dark:text-red-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
            Critical
        </button>
      </div>
      
      {/* Alert List */}
      <div className="max-h-[350px] overflow-y-auto scrollbar-hide">
        {filteredAlerts.length === 0 ? (
          <div className="p-8 text-center text-gray-400 dark:text-gray-500 text-sm flex flex-col items-center gap-2 min-h-[150px] justify-center">
            <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-1">
                 <i className={`fa-solid ${activeTab === 'critical' ? 'fa-triangle-exclamation' : 'fa-check'} text-lg opacity-50`}></i>
            </div>
            <span>No {activeTab === 'all' ? '' : activeTab} notifications</span>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`p-4 border-b border-gray-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group relative ${alert.read ? 'opacity-60 bg-white dark:bg-slate-800' : 'bg-blue-50/30 dark:bg-slate-700/30'}`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                    <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs shadow-sm" 
                    style={{ backgroundColor: CHART_COLORS[alert.disease] || '#9ca3af' }}
                    >
                        <i className="fa-solid fa-cow"></i>
                    </div>
                    {!alert.read && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>}
                </div>
                
                <div className="flex-1 pr-6">
                  <div className="flex justify-between items-start mb-1">
                    <p className={`text-sm font-bold ${alert.read ? 'text-gray-600 dark:text-gray-400' : 'text-gray-800 dark:text-gray-100'}`}>
                      {alert.state}
                    </p>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono whitespace-nowrap">{alert.timestamp.split(' ')[1]}</span>
                  </div>
                   <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-0.5">{alert.disease} Warning</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">{alert.messageEng}</p>
                </div>
                
                {/* Dismiss Button */}
                <button 
                  onClick={(e) => { e.stopPropagation(); onDismiss(alert.id); }}
                  className="absolute top-3 right-3 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                  title="Dismiss"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      {/* Footer */}
      <div className="bg-gray-50 dark:bg-slate-900 px-4 py-3 border-t border-gray-100 dark:border-slate-700 text-center flex justify-between items-center">
         <button onClick={onClose} className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 font-medium">Close</button>
         <button 
          type="button"
          onClick={(e) => { 
            e.stopPropagation();
            onViewLogs(); 
            onClose(); 
          }}
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1"
        >
          View Full Log <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};