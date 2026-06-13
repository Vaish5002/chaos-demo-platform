import { useState } from 'react';
import {
  injectDbTimeout,
  injectMemoryLeak,
  injectCpuSpike,
  injectMissingEnv,
  injectGatewayFailure,
  injectNullPointer,
  injectSlowResponse
} from '../services/api';

const FailureButtons = ({ onInjectionSuccess }) => {
  const [loading, setLoading] = useState(null);
  const [message, setMessage] = useState('');

  const handleInject = async (name, injectionFn) => {
    setLoading(name);
    setMessage('');
    
    try {
      const response = await injectionFn();
      setMessage(`${name} injected successfully! Check logs table below.`);
      
      if (onInjectionSuccess) {
        onInjectionSuccess();
      }
      
      setTimeout(() => setMessage(''), 4000);
    } catch (error) {
      setMessage(`Failed to inject ${name}: ${error.message}`);
      setTimeout(() => setMessage(''), 6000);
    } finally {
      setLoading(null);
    }
  };

  const buttons = [
    { 
      name: 'Database Timeout', 
      fn: injectDbTimeout, 
      description: 'Simulate connection exhaustion and locked database queries',
      theme: 'rose',
      glowClass: 'glow-rose',
      borderClass: 'border-rose-500/20 hover:border-rose-500/50',
      bgClass: 'bg-rose-500/5 hover:bg-rose-500/10 text-rose-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    { 
      name: 'Memory Leak', 
      fn: injectMemoryLeak, 
      description: 'Trigger memory allocation loops to force OOM errors',
      theme: 'amber',
      glowClass: 'glow-amber',
      borderClass: 'border-amber-500/20 hover:border-amber-500/50',
      bgClass: 'bg-amber-500/5 hover:bg-amber-500/10 text-amber-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    { 
      name: 'CPU Spike', 
      fn: injectCpuSpike, 
      description: 'Force runtime infinite loops to trigger 100% compute load',
      theme: 'orange',
      glowClass: 'glow-orange',
      borderClass: 'border-orange-500/20 hover:border-orange-500/50',
      bgClass: 'bg-orange-500/5 hover:bg-orange-500/10 text-orange-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    { 
      name: 'Missing Env', 
      fn: injectMissingEnv, 
      description: 'Unset required configuration environment variables',
      theme: 'violet',
      glowClass: 'glow-violet',
      borderClass: 'border-violet-500/20 hover:border-violet-500/50',
      bgClass: 'bg-violet-500/5 hover:bg-violet-500/10 text-violet-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    { 
      name: 'Gateway Failure', 
      fn: injectGatewayFailure, 
      description: 'Simulate upstream HTTP gateway timeouts and connection aborts',
      theme: 'indigo',
      glowClass: 'glow-indigo',
      borderClass: 'border-indigo-500/20 hover:border-indigo-500/50',
      bgClass: 'bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
        </svg>
      )
    },
    { 
      name: 'Null Exception', 
      fn: injectNullPointer, 
      description: 'Simulate code reference failures causing unhandled exceptions',
      theme: 'pink',
      glowClass: 'glow-pink',
      borderClass: 'border-pink-500/20 hover:border-pink-500/50',
      bgClass: 'bg-pink-500/5 hover:bg-pink-500/10 text-pink-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    { 
      name: 'Slow Response', 
      fn: injectSlowResponse, 
      description: 'Inject thread locks causing severe processing latency',
      theme: 'emerald',
      glowClass: 'glow-emerald',
      borderClass: 'border-emerald-500/20 hover:border-emerald-500/50',
      bgClass: 'bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 relative">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping"></span>
          <span>Failure Injection Control Center</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Trigger real-time failure scenarios to simulate production incidents and write diagnostics logs.
        </p>
      </div>
      
      {message && (
        <div className={`mb-6 p-4 rounded-xl border text-xs font-semibold backdrop-blur-sm animate-pulse transition-all ${
          message.includes('successfully') 
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
            : 'bg-red-500/10 border-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]'
        }`}>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{message}</span>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {buttons.map(({ name, fn, description, borderClass, bgClass, icon, glowClass }) => (
          <button
            key={name}
            onClick={() => handleInject(name, fn)}
            disabled={loading !== null}
            className={`group text-left p-5 rounded-xl border ${borderClass} bg-[#0a0f24]/30 backdrop-blur-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed ${loading === name ? glowClass : ''}`}
          >
            <div className="flex flex-col h-full justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className={`p-2.5 rounded-lg border border-white/[0.04] ${bgClass}`}>
                  {icon}
                </div>
                <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-indigo-400/50 group-hover:animate-ping transition-colors"></div>
              </div>
              
              <div>
                <span className="text-sm font-bold text-gray-200 block group-hover:text-indigo-300 transition-colors">
                  {name}
                </span>
                <span className="text-[11px] text-gray-500 leading-normal block mt-1">
                  {description}
                </span>
              </div>
              
              {loading === name && (
                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/[0.04]">
                  <svg className="animate-spin h-3.5 w-3.5 text-gray-400" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Simulating...</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 text-[10px] text-gray-500 border-t border-white/[0.05] pt-4 flex items-center gap-1.5 font-medium">
        <svg className="w-3.5 h-3.5 text-indigo-400/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Injecting a failure triggers specialized simulators to update log tables and platform health status instantaneously.</span>
      </div>
    </div>
  );
};

export default FailureButtons;
