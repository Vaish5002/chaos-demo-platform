import { useState } from 'react';
import FailureButtons from '../components/FailureButtons';
import StatusCard from '../components/StatusCard';
import LogsTable from '../components/LogsTable';
import ActiveFailure from '../components/ActiveFailure';

const Dashboard = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleInjectionSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#060814] text-gray-100 relative overflow-hidden font-sans pb-12">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[50%] bg-blue-900/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[50%] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none animate-blob"></div>

      {/* Header */}
      <header className="bg-[#080d24]/60 backdrop-blur-md border-b border-white/[0.05] sticky top-0 z-50 transition-all">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.15)] group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6 text-indigo-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white via-gray-100 to-indigo-300 bg-clip-text text-transparent tracking-tight">
                  Chaos Demo Platform
                </h1>
                <p className="text-xs text-gray-400 font-medium mt-0.5">
                  Runtime Error Generation & Log Producer for SmartOps AI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0d122b]/80 rounded-lg border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                <div className="w-2 h-2 bg-emerald-500 rounded-full heartbeat"></div>
                <span className="text-[11px] font-bold text-emerald-400 tracking-wide uppercase">Operational</span>
              </div>
              <div className="px-3 py-1.5 bg-[#0d122b]/80 rounded-lg border border-white/[0.05]">
                <span className="text-xs font-semibold text-indigo-400">Member 2 Integration</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 relative z-10">
        <div className="space-y-8">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="glass-panel rounded-xl p-5 hover:border-white/10 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Scenarios</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">7</p>
                </div>
                <div className="w-11 h-11 bg-indigo-500/10 rounded-lg flex items-center justify-center border border-indigo-500/20">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="glass-panel rounded-xl p-5 hover:border-white/10 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">API Endpoints</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">15</p>
                </div>
                <div className="w-11 h-11 bg-purple-500/10 rounded-lg flex items-center justify-center border border-purple-500/20">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="glass-panel rounded-xl p-5 hover:border-white/10 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Refresh Rate</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">5s</p>
                </div>
                <div className="w-11 h-11 bg-pink-500/10 rounded-lg flex items-center justify-center border border-pink-500/20">
                  <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="glass-panel rounded-xl p-5 hover:border-white/10 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Host Server</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Render</p>
                </div>
                <div className="w-11 h-11 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Failure Injection Control Panel */}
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
      <footer className="bg-[#050714]/80 border-t border-white/[0.05] py-8 mt-16 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">
                SmartOps AI Integration API
              </h3>
              <div className="space-y-2 text-xs font-mono bg-[#0b0f24]/60 p-4 rounded-xl border border-white/[0.05]">
                <div className="flex items-center gap-3 text-gray-400 hover:text-indigo-300 transition-colors">
                  <span className="text-gray-500 font-semibold bg-white/5 px-2 py-0.5 rounded">GET</span>
                  <span className="text-gray-400 font-semibold">/logs</span>
                  <span className="text-gray-600">→</span>
                  <a href="https://chaos-demo-platform.onrender.com/logs" target="_blank" rel="noopener noreferrer" className="hover:underline text-indigo-400">
                    Fetch runtime production logs
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-indigo-300 transition-colors">
                  <span className="text-gray-500 font-semibold bg-white/5 px-2 py-0.5 rounded">GET</span>
                  <span className="text-gray-400 font-semibold">/failures</span>
                  <span className="text-gray-600">→</span>
                  <a href="https://chaos-demo-platform.onrender.com/failures" target="_blank" rel="noopener noreferrer" className="hover:underline text-indigo-400">
                    Fetch failure injection registry
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-indigo-300 transition-colors">
                  <span className="text-gray-500 font-semibold bg-white/5 px-2 py-0.5 rounded">GET</span>
                  <span className="text-gray-400 font-semibold">/status</span>
                  <span className="text-gray-600">→</span>
                  <a href="https://chaos-demo-platform.onrender.com/status" target="_blank" rel="noopener noreferrer" className="hover:underline text-indigo-400">
                    Check system health status
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">
                Platform Diagnostics
              </h3>
              <div className="text-xs text-gray-400 leading-relaxed bg-[#0b0f24]/60 p-4 rounded-xl border border-white/[0.05]">
                <p>
                  This sandbox simulates live backend failures, including database pool exhaustions, gateway 502/503 errors, runaway memory leaks, and CPU throttling.
                </p>
                <p className="mt-2 text-gray-500">
                  Every failure state generates realistic logs that are ingested by the SmartOps Log Agent to build immediate Root Cause Analysis reports.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-4 border-t border-white/[0.05] text-center">
            <p className="text-[11px] text-gray-600 font-medium">
              Chaos Demo Platform © 2026 | Built for SmartOps AI Integration
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
