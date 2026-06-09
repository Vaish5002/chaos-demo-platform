import { useState, useEffect } from 'react';
import { getFailures } from '../services/api';

const ActiveFailure = ({ refreshTrigger }) => {
  const [failures, setFailures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFailures = async () => {
    try {
      const response = await getFailures();
      setFailures(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFailures();
    
    // Auto-refresh every 5 seconds
    const interval = setInterval(fetchFailures, 5000);
    
    return () => clearInterval(interval);
  }, [refreshTrigger]);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getFailureDetails = (type) => {
    const details = {
      DB_TIMEOUT: { icon: '🗄️', color: 'from-red-500 to-red-600', name: 'Database Timeout' },
      MEMORY_LEAK: { icon: '💾', color: 'from-orange-500 to-orange-600', name: 'Memory Leak' },
      CPU_SPIKE: { icon: '⚡', color: 'from-yellow-500 to-yellow-600', name: 'CPU Spike' },
      MISSING_ENV: { icon: '⚙️', color: 'from-green-500 to-green-600', name: 'Missing ENV' },
      GATEWAY_FAILURE: { icon: '🌐', color: 'from-blue-500 to-blue-600', name: 'Gateway Failure' },
      NULL_POINTER: { icon: '❌', color: 'from-purple-500 to-purple-600', name: 'Null Pointer' },
      SLOW_RESPONSE: { icon: '🐌', color: 'from-pink-500 to-pink-600', name: 'Slow Response' }
    };
    return details[type] || { icon: '🔥', color: 'from-gray-500 to-gray-600', name: type };
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
          <span className="text-3xl">📜</span>
          Failure History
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
          <span className="text-3xl">📜</span>
          Failure History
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

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="text-3xl">📜</span>
            Failure History
          </h2>
          <p className="text-slate-400 text-sm mt-1">Complete timeline of injected failures</p>
        </div>
        <div className="bg-purple-500 text-white px-4 py-2 rounded-lg font-bold">
          {failures.length}
        </div>
      </div>
      
      {failures.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="text-6xl mb-4">📝</div>
          <p className="text-xl text-slate-300 font-semibold">No failures recorded yet</p>
          <p className="text-slate-400 mt-2">Inject a failure to see it tracked here</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {failures.map((failure, index) => {
            const details = getFailureDetails(failure.failure_type);
            return (
              <div
                key={failure.id}
                className="group relative bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${details.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <span className="text-3xl">{details.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono font-bold text-lg text-white">
                          {details.name}
                        </span>
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          failure.status === 'ACTIVE' 
                            ? 'bg-red-500 text-white animate-pulse' 
                            : 'bg-green-500 text-white'
                        }`}>
                          {failure.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span>🕒</span>
                        <span className="font-mono">{formatTimestamp(failure.created_at)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-slate-500 font-mono text-sm">
                    #{failure.id}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          <span>Live tracking • Auto-refresh: 5s</span>
        </div>
        <span>Total events: {failures.length}</span>
      </div>
    </div>
  );
};

export default ActiveFailure;
