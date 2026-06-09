import { useState, useEffect } from 'react';
import { getStatus } from '../services/api';

const StatusCard = ({ refreshTrigger }) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pulse, setPulse] = useState(false);

  const fetchStatus = async () => {
    try {
      const response = await getStatus();
      setStatus(response.data);
      setError(null);
      setPulse(true);
      setTimeout(() => setPulse(false), 500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(fetchStatus, 5000);
    
    return () => clearInterval(interval);
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
          <span className="text-3xl">📊</span>
          System Status
        </h2>
        <div className="flex items-center justify-center py-12">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-indigo-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
          <span className="text-3xl">📊</span>
          System Status
        </h2>
        <div className="bg-red-500/10 border border-red-500/30 text-red-300 p-6 rounded-xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl">❌</span>
            <div>
              <p className="font-semibold">Connection Error</p>
              <p className="text-sm text-red-400 mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isHealthy = status?.status === 'HEALTHY';
  const activeFailures = status?.active_failures || [];

  return (
    <div className={`bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border transition-all duration-300 ${
      pulse ? 'scale-[1.02]' : 'scale-100'
    } ${isHealthy ? 'border-green-500/30' : 'border-red-500/30'}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <span className="text-3xl">📊</span>
          System Status
        </h2>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full animate-pulse ${isHealthy ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-slate-400 text-sm">Live</span>
        </div>
      </div>
      
      <div className={`relative p-6 rounded-xl border-2 ${
        isHealthy 
          ? 'bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/30' 
          : 'bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/30'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              isHealthy ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              <span className="text-4xl">{isHealthy ? '✅' : '⚠️'}</span>
            </div>
            <div>
              <p className={`text-2xl font-bold ${isHealthy ? 'text-green-400' : 'text-red-400'}`}>
                {isHealthy ? 'HEALTHY' : 'DEGRADED'}
              </p>
              <p className="text-slate-400 text-sm mt-1">
                {isHealthy ? 'All systems operational' : 'Active failures detected'}
              </p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-lg font-bold text-lg ${
            isHealthy 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {activeFailures.length}
          </div>
        </div>
        
        {activeFailures.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <span>🔴</span>
              Active Failures:
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {activeFailures.map((failure, index) => (
                <div 
                  key={index} 
                  className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-lg border-l-4 border-red-500 hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-sm font-bold text-red-400">
                      {failure.failure_type}
                    </span>
                    <span className="text-xs bg-red-500 text-white px-3 py-1 rounded-full font-semibold">
                      {failure.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
          <span>Auto-refresh: 5s</span>
        </div>
        <span>Last updated: {new Date().toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default StatusCard;
