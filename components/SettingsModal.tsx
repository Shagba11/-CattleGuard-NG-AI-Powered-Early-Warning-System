
import React, { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsAlerts: true,
    twoFactor: false,
    language: 'English',
    highContrast: false,
    dataSaver: false
  });

  if (!isOpen) return null;

  const handleSave = () => {
    onShowToast('Account settings saved successfully.', 'success');
    onClose();
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fa-solid fa-gear text-gray-500"></i> Settings
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Notifications */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Notifications</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700 dark:text-gray-200">Email Summaries</span>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" checked={settings.emailNotifications} onChange={() => toggleSetting('emailNotifications')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 duration-200 ease-in"/>
                  <span className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${settings.emailNotifications ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-700'}`}></span>
                </div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700 dark:text-gray-200">Critical SMS Alerts</span>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" checked={settings.smsAlerts} onChange={() => toggleSetting('smsAlerts')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 duration-200 ease-in"/>
                  <span className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${settings.smsAlerts ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-700'}`}></span>
                </div>
              </label>
            </div>
          </div>

          {/* Security */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Security</h3>
            <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700 dark:text-gray-200">Two-Factor Authentication (2FA)</span>
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" checked={settings.twoFactor} onChange={() => toggleSetting('twoFactor')} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 duration-200 ease-in"/>
                  <span className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${settings.twoFactor ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-700'}`}></span>
                </div>
            </label>
            <button className="text-xs text-blue-500 mt-2 hover:underline">Change Password</button>
          </div>

          {/* Preferences */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Preferences</h3>
            <div className="flex items-center justify-between mb-3">
               <span className="text-sm text-gray-700 dark:text-gray-200">Language</span>
               <select 
                 value={settings.language}
                 onChange={(e) => setSettings({...settings, language: e.target.value})}
                 className="text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-600 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
               >
                 <option>English</option>
                 <option>Hausa</option>
                 <option>French</option>
               </select>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-slate-800 px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end gap-3">
           <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
           <button onClick={handleSave} className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-sm transition-colors">Save Changes</button>
        </div>
        
        <style>{`
          .toggle-checkbox:checked { right: 0; border-color: #22c55e; }
          .toggle-checkbox { right: 50%; border-color: #e5e7eb; transition: all 0.3s; }
          .dark .toggle-checkbox { border-color: #334155; }
        `}</style>
      </div>
    </div>
  );
};
