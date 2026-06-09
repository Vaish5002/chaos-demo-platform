import { useState } from 'react';
import FailureButtons from '../components/FailureButtons';
import StatusCard from '../components/StatusCard';
import LogsTable from '../components/LogsTable';
import ActiveFailure from '../components/ActiveFailure';

const Dashboard = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleInjectionSuccess = () => {
    // Trigger refresh for all components
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-2xl border-b border-white/10">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-6 py-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                  <span className="text-4xl">🔥</span>
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    Chaos Demo Platform
                  </h1>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <p className="text-indigo-100 text-sm md:text-base font-medium">
                      Runtime Error Generation & Log Producer for SmartOps AI
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                <p className="text-sm font-semibold text-white flex items-center gap-2">
                  <span>👤</span>
                  Member 2 Project
                </p>
              </div>
              <div className="bg-green-500/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-green-500/30">
                <p className="text-sm font-bold text-green-300 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Production
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 relative z-10">
        <div className="space-y-8">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 border border-blue-500/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm font-semibold mb-1">Total Scenarios</p>
                  <p className="text-4xl font-bold text-white">7</p>
                </div>
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">🎯</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 border border-purple-500/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm font-semibold mb-1">APIs Available</p>
                  <p className="text-4xl font-bold text-white">15</p>
                </div>
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">🔌</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 border border-green-500/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-200 text-sm font-semibold mb-1">Auto-Refresh</p>
                  <p className="text-4xl font-bold text-white">5s</p>
                </div>
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">🔄</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6 border border-orange-500/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-200 text-sm font-semibold mb-1">Backend Status</p>
                  <p className="text-xl font-bold text-white">Render</p>
                </div>
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">🚀</span>
                </div>
              </div>
            </div>
          </div>

          {/* Failure Injection Panel */}
          <FailureButtons onInjectionSuccess={handleInjectionSuccess} />

          {/* Status and History Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <StatusCard refreshTrigger={refreshTrigger} />
            <ActiveFailure refreshTrigger={refreshTrigger} />
          </div>

          {/* Logs Table */}
          <LogsTable refreshTrigger={refreshTrigger} />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-slate-900 to-slate-800 border-t border-slate-700 py-8 mt-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                <span>🔗</span>
                SmartOps AI Integration URLs
              </h3>
              <div className="space-y-2 text-sm font-mono bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors">
                  <span>📊</span>
                  <a href="https://chaos-demo-platform.onrender.com/logs" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    /logs
                  </a>
                </div>
                <div className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                  <span>📊</span>
                  <a href="https://chaos-demo-platform.onrender.com/failures" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    /failures
                  </a>
                </div>
                <div className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors">
                  <span>📊</span>
                  <a href="https://chaos-demo-platform.onrender.com/status" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    /status
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                <span>ℹ️</span>
                About This Platform
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                The Chaos Demo Platform simulates real-world production failures including database timeouts, memory leaks, CPU spikes, and more. 
                All events are tracked and exposed via REST APIs for SmartOps AI to analyze and diagnose automatically.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-700 text-center">
            <p className="text-slate-500 text-sm">
              🎯 Chaos Demo Platform © 2026 | Built for SmartOps AI Integration | 
              <span className="text-indigo-400 font-semibold"> Powered by React + FastAPI</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
