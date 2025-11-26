import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (remember: boolean) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API authentication delay
    setTimeout(() => {
      setLoading(false);
      if (email && password) {
        onLogin(rememberMe);
      } else {
        setError('Please enter valid credentials.');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80")',
          filter: 'brightness(0.3)'
        }}
      ></div>

      {/* Login Card */}
      <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/20">
            <i className="fa-solid fa-cow text-3xl text-white"></i>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">CattleGuard-NG</h1>
          <p className="text-slate-300 text-sm font-medium tracking-wide uppercase">Federal Ministry of Agriculture</p>
          <p className="text-slate-400 text-xs mt-1">Early Warning System Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm text-center">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2 ml-1">Official Email</label>
            <div className="relative">
              <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@fmard.gov.ng"
                className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2 ml-1">Secure Password</label>
            <div className="relative">
              <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={rememberMe} 
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 border rounded transition-colors ${rememberMe ? 'bg-green-500 border-green-500' : 'bg-slate-800 border-slate-600'}`}>
                  {rememberMe && <i className="fa-solid fa-check text-[10px] text-white absolute inset-0 flex items-center justify-center"></i>}
                </div>
              </div>
              <span className="ml-2 text-sm text-slate-300">Remember me</span>
            </label>
            <a href="#" className="text-sm text-green-400 hover:text-green-300 hover:underline">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-600/20 transition-all transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <>
                <i className="fa-solid fa-circle-notch fa-spin"></i> Authenticating...
              </>
            ) : (
              <>
                Access System <i className="fa-solid fa-arrow-right"></i>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-400">
            Authorized Personnel Only. <br/>
            Contact IT Support: <a href="#" className="text-green-400 hover:underline">helpdesk@fmard.gov.ng</a>
          </p>
          <div className="mt-4 flex justify-center gap-4 opacity-50">
            <i className="fa-brands fa-react text-slate-500 text-xl" title="React"></i>
            <i className="fa-brands fa-python text-slate-500 text-xl" title="Python"></i>
            <i className="fa-solid fa-satellite text-slate-500 text-xl" title="Satellite Data"></i>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 text-right">
          <p className="text-[10px] text-white/30 font-mono">System v2.5.0 • Secure Connection</p>
      </div>
    </div>
  );
};