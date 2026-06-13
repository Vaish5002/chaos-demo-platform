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

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 p-6">
        <h2 className="text-lg font-semibold text-gray-100 mb-4">Failure History</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 p-6">
        <h2 className="text-lg font-semibold text-gray-100 mb-4">Failure History</h2>
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded text-sm">
          Connection Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-full min-h-[340px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-sm font-bold text-gray-200 uppercase tracking-widest flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Incident Registry History</span>
            </h2>
            <p className="text-[10px] text-gray-400 mt-1">Timeline logs of all active and resolved injections</p>
          </div>
          <div className="bg-[#0b0f24]/80 text-purple-400 border border-purple-500/20 px-2.5 py-1 rounded-lg text-xs font-bold font-mono shadow-[0_0_15px_rgba(168,85,247,0.1)]">
            {failures.length}
          </div>
        </div>
        
        {failures.length === 0 ? (
          <div className="text-center py-12 bg-white/[0.01] rounded-xl border border-white/[0.04] p-6">
            <p className="text-gray-400 text-xs font-semibold">No injection registry records found.</p>
            <p className="text-gray-600 text-[10px] mt-1 font-medium">Use the panel above to simulate your first system failure.</p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {failures.map((failure) => (
              <div
                key={failure.id}
                className="bg-[#0b0f24]/30 backdrop-blur-sm p-3 rounded-xl border border-white/[0.04] hover:border-white/10 transition-colors flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-xs text-gray-200 font-bold">
                      {failure.failure_type}
                    </span>
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full uppercase tracking-wider ${
                      failure.status === 'ACTIVE' 
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {failure.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono font-medium">
                    {formatTimestamp(failure.created_at)}
                  </div>
                </div>
                <div className="text-gray-500 font-mono text-xs font-bold bg-white/[0.02] border border-white/[0.04] px-2 py-1 rounded-lg">
                  #{failure.id}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500 border-t border-white/[0.04] pt-3 font-semibold">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping"></div>
          <span>Automatic audit active</span>
        </div>
        <span>Total simulated: {failures.length}</span>
      </div>
    </div>
  );
};

export default ActiveFailure;
