import React, { useState, useEffect } from 'react';
import { RiskMap } from './components/RiskMap';
import { DiseaseChart } from './components/DiseaseChart';
import { AlertPanel } from './components/AlertPanel';
import { CriticalModal } from './components/CriticalModal';
import { NotificationDropdown } from './components/NotificationDropdown';
import { AlertHistory } from './components/AlertHistory';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { UserProfile } from './components/UserProfile';
import { UserDirectory } from './components/UserDirectory';
import { LoginPage } from './components/LoginPage';
import { StateData, AlertLog, RiskLevel, User } from './types';
import { NIGERIA_NORTH_STATES, MOCK_ALERTS } from './constants';

function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [activeState, setActiveState] = useState<StateData | null>(NIGERIA_NORTH_STATES[0]);
  const [view, setView] = useState<'dashboard' | 'analytics' | 'logs' | 'reports' | 'directory' | 'profile'>('dashboard');
  const [alerts, setAlerts] = useState<AlertLog[]>(MOCK_ALERTS);
  
  // Notification System State
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [criticalModalOpen, setCriticalModalOpen] = useState(false);
  const [criticalStates, setCriticalStates] = useState<StateData[]>([]);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // User Navigation State
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Theme State
  const [darkMode, setDarkMode] = useState(false);

  // Check for persistent login on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('cattleguard_auth');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      // On load (or login), check for critical states
      const critical = NIGERIA_NORTH_STATES.filter(s => s.riskLevel === RiskLevel.Critical);
      if (critical.length > 0) {
        setCriticalStates(critical);
        setCriticalModalOpen(true);
        
        // Also trigger a system notification (toast)
        handleShowToast(`${critical.length} Critical Risk Alerts Detected! Check details immediately.`, 'error');
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    // Apply dark mode class to body
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (remember: boolean) => {
    setIsAuthenticated(true);
    if (remember) {
      localStorage.setItem('cattleguard_auth', 'true');
    }
    handleShowToast('Welcome back, Dr. Amina Bello.', 'success');
  };

  const handleLogout = () => {
    handleShowToast('Logging out secure session...', 'success');
    localStorage.removeItem('cattleguard_auth');
    setTimeout(() => {
       setIsAuthenticated(false);
       setView('dashboard'); // Reset view for next login
       setCriticalModalOpen(false);
    }, 1000);
  };

  // Alert Handlers
  const handleAlertSent = (newAlert: AlertLog) => {
    setAlerts(prev => [newAlert, ...prev]);
  };

  const handleMarkAllRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
    setNotificationOpen(false);
    handleShowToast('All notifications marked as read', 'success');
  };

  const handleDismissNotification = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const handleDeployCriticalAlerts = () => {
     // Simulate mass broadcast
     const newAlerts = criticalStates.map((state, idx) => ({
        id: `sys-crit-${Date.now()}-${idx}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
        state: state.name,
        lga: 'All LGAs',
        disease: state.dominantDisease,
        recipients: state.cattlePopulation > 1000000 ? 5000 : 2500,
        messageEng: `CRITICAL ALERT: High ${state.dominantDisease} risk detected in ${state.name}. Immediate vaccination required.`,
        messageHausa: `GARGADI MAI ZAFI: Hadarin ${state.dominantDisease} yana da yawa a ${state.name}. Yi rigakafi nan take.`,
        status: 'Sent' as const,
        read: true
     }));
     
     setAlerts(prev => [...newAlerts, ...prev]);
     handleShowToast(`Successfully broadcasted ${criticalStates.length} critical alerts.`, 'success');
  };

  const handleViewCriticalDetails = (state: StateData) => {
    setActiveState(state);
    setView('dashboard');
    setCriticalModalOpen(false);
    handleShowToast(`Navigated to ${state.name} Dashboard view`, 'success');
  };

  const handleGenerateReport = () => {
    handleShowToast('Generating Ad-Hoc Ministry Report... Please wait.', 'success');
    
    // Simulate processing delay
    setTimeout(() => {
      // Create a dummy text file to download
      const reportContent = `
CATTLEGUARD-NG AD-HOC VETERINARY REPORT
Date: ${new Date().toLocaleString()}
Generated By: ${selectedUser?.name || 'Dr. Amina Bello'} (Chief Vet. Officer)
------------------------------------------------------------

EXECUTIVE SUMMARY
Current system status indicates nominal operation across ${(100 - (criticalStates.length / NIGERIA_NORTH_STATES.length) * 100).toFixed(1)}% of monitored states.
Critical risks identified in: ${criticalStates.length > 0 ? criticalStates.map(s => s.name).join(', ') : 'None'}.

ACTIVE ALERTS (${alerts.length})
- Critical: ${alerts.filter(a => a.messageEng.toUpperCase().includes('CRITICAL')).length}
- Warnings: ${alerts.filter(a => !a.messageEng.toUpperCase().includes('CRITICAL')).length}

RECENT SYSTEM ACTIVITY
${alerts.slice(0, 5).map(a => `- [${a.timestamp}] ${a.state}: ${a.disease} (${a.status})`).join('\n')}

RECOMMENDATIONS
1. Continue surveillance in border regions.
2. Verify vaccination stocks in Zonal offices.
3. Deploy rapid response teams to critical sectors.

------------------------------------------------------------
CONFIDENTIAL - FEDERAL MINISTRY OF AGRICULTURE
      `.trim();

      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Ministry_Report_${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      handleShowToast('Report generated and downloaded successfully.', 'success');
    }, 2000);
  };

  // Toast System
  const handleShowToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Navigation Handlers
  const handleViewLogs = () => {
    setView('logs');
    setNotificationOpen(false);
  };

  const handleUserProfile = (user: User | null) => {
    setSelectedUser(user);
    setView('profile');
  };

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return (
      <>
        {toast && (
          <div className={`fixed top-4 right-4 z-[60] px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in text-white font-medium ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
             <i className={`fa-solid ${toast.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
             {toast.message}
          </div>
        )}
        <LoginPage onLogin={handleLogin} />
      </>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-200`}>
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[60] px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in text-white font-medium ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
           <i className={`fa-solid ${toast.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
           {toast.message}
        </div>
      )}

      {/* Critical Modal */}
      <CriticalModal 
        isOpen={criticalModalOpen} 
        onClose={() => setCriticalModalOpen(false)} 
        criticalStates={criticalStates}
        onDeploy={handleDeployCriticalAlerts}
        onViewDetails={handleViewCriticalDetails}
      />

      {/* Sidebar / Navigation */}
      <nav className="fixed top-0 left-0 h-full w-20 bg-slate-900 flex flex-col items-center py-6 z-50 shadow-xl">
        <div className="mb-8 w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-green-500/30">
          <i className="fa-solid fa-cow"></i>
        </div>
        
        <div className="flex-1 flex flex-col gap-6 w-full">
          <NavButton icon="fa-chart-pie" label="Dashboard" active={view === 'dashboard'} onClick={() => setView('dashboard')} />
          <NavButton icon="fa-chart-line" label="Analytics" active={view === 'analytics'} onClick={() => setView('analytics')} />
          <NavButton icon="fa-map-location-dot" label="Geo Risk" active={false} onClick={() => setView('dashboard')} />
          <NavButton icon="fa-bell" label="Alerts" active={view === 'logs'} onClick={() => setView('logs')} badge={alerts.filter(a => !a.read).length} />
          <NavButton icon="fa-users" label="Directory" active={view === 'directory'} onClick={() => setView('directory')} />
          <NavButton icon="fa-file-medical" label="Reports" active={view === 'reports'} onClick={() => setView('reports')} />
        </div>

        <div className="mt-auto flex flex-col gap-6">
           <NavButton 
              icon="fa-circle-user" 
              label="Profile" 
              active={view === 'profile' && selectedUser === null} 
              onClick={() => handleUserProfile(null)} // null = current user
           />
           <button 
             onClick={() => setDarkMode(!darkMode)}
             className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
             title="Toggle Theme"
             type="button"
           >
             <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
           </button>
           <button 
             onClick={handleLogout}
             className="w-10 h-10 rounded-xl flex items-center justify-center text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-all mb-4 cursor-pointer z-50" 
             title="Logout"
             type="button"
           >
             <i className="fa-solid fa-arrow-right-from-bracket"></i>
           </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pl-20 min-h-screen">
        {/* Header - Split Design */}
        <header className="sticky top-0 z-30 flex w-full shadow-md">
          {/* Green Section: Title, Info, Notifications */}
          <div className="flex-1 bg-green-700 dark:bg-green-900 px-8 py-4 flex justify-between items-center transition-colors">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                CattleGuard-NG <span className="bg-green-800 text-green-100 border border-green-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold">Early Warning System</span>
              </h1>
              <p className="text-xs text-green-100 font-medium mt-0.5">Federal Ministry of Agriculture & Rural Development</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-800/50 rounded-lg border border-green-600">
                 <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                 <span className="text-xs font-mono text-green-100">System Online • v2.5.0</span>
              </div>

              <div className="relative">
                <button 
                  className="relative w-10 h-10 rounded-full bg-green-800 hover:bg-green-600 text-white transition-colors border border-green-600"
                  onClick={() => setNotificationOpen(!notificationOpen)}
                >
                  <i className="fa-regular fa-bell"></i>
                  {alerts.some(a => !a.read) && (
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                  )}
                </button>
                
                <NotificationDropdown 
                  isOpen={notificationOpen}
                  alerts={alerts}
                  onClose={() => setNotificationOpen(false)}
                  onMarkAllRead={handleMarkAllRead}
                  onDismiss={handleDismissNotification}
                  onViewLogs={handleViewLogs}
                />
              </div>
            </div>
          </div>

          {/* White/Dark Section: Profile */}
          <div 
            className="bg-white dark:bg-slate-900 px-8 py-4 flex items-center gap-3 cursor-pointer border-b border-gray-100 dark:border-slate-800 shadow-sm"
            onClick={() => handleUserProfile(null)}
          >
             <div className="text-right hidden md:block">
               <p className="text-sm font-bold text-gray-800 dark:text-white">Dr. Amina Bello</p>
               <p className="text-xs text-gray-400 dark:text-gray-500">Chief Vet. Officer</p>
             </div>
             <img src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=200&q=80" alt="Profile" className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-slate-700 shadow-sm bg-gray-200 object-cover" />
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {view === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
               <div className="lg:col-span-2 space-y-8">
                  <RiskMap 
                    onStateSelect={setActiveState} 
                    selectedStateId={activeState?.id || null} 
                  />
                  {activeState && (
                    <DiseaseChart 
                      stateName={activeState.name} 
                      isDarkMode={darkMode}
                    />
                  )}
               </div>
               <div className="lg:col-span-1">
                  <AlertPanel 
                    activeState={activeState} 
                    alerts={alerts}
                    onAlertSent={handleAlertSent}
                    onShowToast={handleShowToast}
                  />
               </div>
            </div>
          )}

          {view === 'analytics' && <AnalyticsDashboard />}
          
          {view === 'logs' && <AlertHistory alerts={alerts} />}
          
          {view === 'profile' && (
            <UserProfile 
              onShowToast={handleShowToast} 
              user={selectedUser} // Pass selected user (or null for current user)
            />
          )}

          {view === 'directory' && (
            <UserDirectory 
              onShowToast={handleShowToast} 
              onViewProfile={handleUserProfile}
            />
          )}
          
          {view === 'reports' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-fade-in text-gray-400 dark:text-gray-500">
               <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                 <i className="fa-solid fa-file-contract text-3xl"></i>
               </div>
               <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Monthly Reports</h2>
               <p className="max-w-md">Detailed PDF reports for Ministry audits are generated automatically on the 1st of every month. Please check back later.</p>
               <button 
                 onClick={handleGenerateReport}
                 className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-md mt-4 flex items-center gap-2"
               >
                 <i className="fa-solid fa-download"></i> Generate Ad-Hoc Report
               </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// Helper Component for Navigation Buttons
const NavButton = ({ icon, label, active, onClick, badge }: { icon: string, label: string, active: boolean, onClick: () => void, badge?: number }) => (
  <button 
    onClick={onClick}
    className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    title={label}
    type="button"
  >
    <i className={`fa-solid ${icon} text-lg`}></i>
    {badge ? (
       <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white border-2 border-slate-900">
         {badge > 9 ? '9+' : badge}
       </span>
    ) : null}
    
    {/* Tooltip on hover */}
    <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
      {label}
    </span>
  </button>
);

export default App;