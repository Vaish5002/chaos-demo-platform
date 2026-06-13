import { useState, useEffect } from 'react';
import { getLogs } from '../services/api';

const LogsTable = ({ refreshTrigger }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const fetchLogs = async () => {
    try {
      const response = await getLogs(100);
      setLogs(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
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

  const getLevelStyle = (level) => {
    const styles = {
      ERROR: {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/30'
      },
      WARNING: {
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        border: 'border-amber-500/30'
      },
      INFO: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        border: 'border-blue-500/30'
      }
    };
    return styles[level] || styles.INFO;
  };

  const filteredLogs = filter === 'ALL' ? logs : logs.filter(log => log.level === filter);

  if (loading) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 p-6">
        <h2 className="text-lg font-semibold text-gray-100 mb-4">Runtime Logs</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-800 p-6">
        <h2 className="text-lg font-semibold text-gray-100 mb-4">Runtime Logs</h2>
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded text-sm">
          Connection Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            <span>Diagnostics Log Stream</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">Real-time system error and warn logs produced by active failures.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-white/[0.02] border border-white/[0.04] p-1 rounded-xl">
            {['ALL', 'ERROR', 'WARNING', 'INFO'].map(level => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === level
                    ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.02]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          
          <div className="bg-[#0b0f24]/80 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-xs font-bold font-mono shadow-[0_0_15px_rgba(99,102,241,0.1)]">
            {filteredLogs.length}
          </div>
        </div>
      </div>
      
      {filteredLogs.length === 0 ? (
        <div className="text-center py-16 bg-white/[0.01] rounded-2xl border border-white/[0.04] p-6">
          <p className="text-gray-400 text-sm font-semibold">No telemetry logs available.</p>
          <p className="text-gray-600 text-xs mt-1">Logs will automatically populate when failures are injected.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/[0.05] bg-white/[0.01] backdrop-blur-sm">
          <div className="overflow-x-auto max-h-[420px] overflow-y-auto pr-1">
            <table className="min-w-full divide-y divide-white/[0.03]">
              <thead className="bg-[#0b0f24]/80 sticky top-0 backdrop-blur-md z-10">
                <tr>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-white/[0.03]">
                    Timestamp
                  </th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-white/[0.03]">
                    Level
                  </th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-white/[0.03]">
                    Source
                  </th>
                  <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-white/[0.03]">
                    Message
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.02]">
                {filteredLogs.map((log) => {
                  const style = getLevelStyle(log.level);
                  return (
                    <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3 whitespace-nowrap text-xs text-gray-400 font-mono font-medium">
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-0.5 text-[9px] font-bold rounded-full border uppercase tracking-wider ${style.bg} ${style.text} ${style.border}`}>
                          {log.level}
                        </span>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-xs text-indigo-300 font-mono font-semibold">
                        {log.source}
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-300 font-medium">
                        {log.message}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500 border-t border-white/[0.04] pt-3 font-semibold">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></div>
          <span>Streaming live logs from database</span>
        </div>
        <span>Showing {filteredLogs.length} of {logs.length} entries</span>
      </div>
    </div>
  );
};

export default LogsTable;
