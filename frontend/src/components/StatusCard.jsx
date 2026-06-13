import { useState, useEffect } from 'react';
import { getStatus } from '../services/api';

const StatusCard = ({ refreshTrigger }) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStatus = async () => {
    try {
      const response = await getStatus();
      setStatus(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-6">
        <h2 className="text-sm font-bold text-gray-200 uppercase tracking-widest mb-4">Platform Health</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel rounded-2xl p-6">
        <h2 className="text-sm font-bold text-gray-200 uppercase tracking-widest mb-4">Platform Health</h2>
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-xs flex items-center gap-2">
          <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>Connection Error: {error}</span>
        </div>
      </div>
    );
  }

  const isHealthy = status?.status === 'HEALTHY';
  const activeFailures = status?.active_failures || [];

  return (
    <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-full min-h-[340px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold text-gray-200 uppercase tracking-widest flex items-center gap-2">
            <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Platform Health Monitor</span>
          </h2>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isHealthy ? 'bg-emerald-500' : 'bg-rose-500'} heartbeat`}></div>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Live Telemetry</span>
          </div>
        </div>
        
        <div className={`p-5 rounded-xl border backdrop-blur-sm ${
          isHealthy 
            ? 'bg-emerald-500/5 border-emerald-500/10' 
            : 'bg-rose-500/5 border-rose-500/10'
        }`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className={`text-xl font-bold tracking-tight ${isHealthy ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isHealthy ? 'SYSTEM OPERATIONAL' : 'SYSTEM DEGRADED'}
              </p>
              <p className="text-xs text-gray-400 mt-1 leading-normal">
                {isHealthy ? 'All services and simulated adapters are running optimally.' : 'Performance anomalies or failure flags have been detected.'}
              </p>
            </div>
            <div className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
              isHealthy 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
              {activeFailures.length} {activeFailures.length === 1 ? 'Error Active' : 'Errors Active'}
            </div>
          </div>
          
          {activeFailures.length > 0 ? (
            <div className="mt-5 pt-5 border-t border-white/[0.04]">
              <h3 className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-wider">
                Diagnostics Registry
              </h3>
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {activeFailures.map((failure, index) => (
                  <div 
                    key={index} 
                    className="bg-rose-950/10 p-3 rounded-lg border border-rose-500/20 border-l-4 border-l-rose-500 flex items-center justify-between"
                  >
                    <span className="font-mono text-xs text-rose-300 font-semibold">
                      {failure.failure_type}
                    </span>
                    <span className="text-[9px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {failure.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 pt-5 border-t border-white/[0.04] text-center py-4 text-xs text-gray-500 flex items-center justify-center gap-1.5 font-medium">
              <svg className="w-4 h-4 text-emerald-400/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Zero issues detected. SmartOps AI telemetry is clean.</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500 border-t border-white/[0.04] pt-3 font-semibold">
        <span>Refresh Rate: 5s</span>
        <span>Last Ping: {new Date().toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default StatusCard;
