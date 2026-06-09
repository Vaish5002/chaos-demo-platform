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
      setMessage(`✅ ${name} injected successfully!`);
      
      if (onInjectionSuccess) {
        onInjectionSuccess();
      }
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(`❌ Failed to inject ${name}: ${error.message}`);
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setLoading(null);
    }
  };

  const buttons = [
    { 
      name: 'DB Timeout', 
      fn: injectDbTimeout, 
      color: 'from-red-600 to-red-700 hover:from-red-500 hover:to-red-600',
      icon: '🗄️',
      description: 'Simulate database connection timeout'
    },
    { 
      name: 'Memory Leak', 
      fn: injectMemoryLeak, 
      color: 'from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600',
      icon: '💾',
      description: 'Trigger memory exhaustion'
    },
    { 
      name: 'CPU Spike', 
      fn: injectCpuSpike, 
      color: 'from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600',
      icon: '⚡',
      description: 'Create CPU overload scenario'
    },
    { 
      name: 'Missing ENV', 
      fn: injectMissingEnv, 
      color: 'from-green-600 to-green-700 hover:from-green-500 hover:to-green-600',
      icon: '⚙️',
      description: 'Missing environment variable'
    },
    { 
      name: 'Gateway Failure', 
      fn: injectGatewayFailure, 
      color: 'from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600',
      icon: '🌐',
      description: 'External service unavailable'
    },
    { 
      name: 'Null Pointer', 
      fn: injectNullPointer, 
      color: 'from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600',
      icon: '❌',
      description: 'Runtime exception error'
    },
    { 
      name: 'Slow Response', 
      fn: injectSlowResponse, 
      color: 'from-pink-600 to-pink-700 hover:from-pink-500 hover:to-pink-600',
      icon: '🐌',
      description: 'Performance degradation'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="text-4xl">🔥</span>
            Chaos Injection Control Panel
          </h2>
          <p className="text-slate-400 mt-2">Select a failure scenario to simulate in real-time</p>
        </div>
        <div className="bg-indigo-500/20 px-4 py-2 rounded-lg border border-indigo-500/30">
          <span className="text-indigo-300 font-semibold">7 Scenarios</span>
        </div>
      </div>
      
      {message && (
        <div className={`mb-6 p-4 rounded-xl border backdrop-blur-sm ${
          message.includes('✅') 
            ? 'bg-green-500/10 border-green-500/30 text-green-300' 
            : 'bg-red-500/10 border-red-500/30 text-red-300'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{message.includes('✅') ? '✅' : '❌'}</span>
            <span className="font-medium">{message}</span>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {buttons.map(({ name, fn, color, icon, description }) => (
          <button
            key={name}
            onClick={() => handleInject(name, fn)}
            disabled={loading === name}
            className={`group relative bg-gradient-to-br ${color} text-white font-semibold py-5 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-2xl border border-white/10`}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl group-hover:scale-110 transition-transform">{icon}</span>
              {loading === name ? (
                <div className="flex flex-col items-center">
                  <svg className="animate-spin h-6 w-6 mb-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span className="text-sm">Injecting...</span>
                </div>
              ) : (
                <>
                  <span className="text-lg font-bold">{name}</span>
                  <span className="text-xs text-white/70 text-center">{description}</span>
                </>
              )}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
        <span className="text-xl">💡</span>
        <p>
          <strong className="text-slate-300">Pro Tip:</strong> Each injection generates realistic error logs and updates system status immediately.
          All events are tracked for SmartOps AI analysis.
        </p>
      </div>
    </div>
  );
};

export default FailureButtons;
