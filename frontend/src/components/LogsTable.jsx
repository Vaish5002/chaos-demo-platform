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
    
    // Auto-refresh every 5 seconds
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
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        border: 'border-red-500/30',
        icon: '🔴'
      },
      WARNING: {
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-400',
        border: 'border-yellow-500/30',
        icon: '🟡'
      },
      INFO: {
        bg: 'bg-blue-500/20',
        text: 'text-blue-400',
        border: 'border-blue-500/30',
        icon: '🔵'
      }
    };
    return styles[level] || styles.INFO;
  };

  const filteredLogs = filter === 'ALL' ? logs : logs.filter(log => log.level === filter);

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
          <span className="text-3xl">📋</span>
          Runtime Logs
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
          <span className="text-3xl">📋</span>
          Runtime Logs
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
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="text-3xl">📋</span>
            Runtime Logs
          </h2>
          <p className="text-slate-400 text-sm mt-1">Real-time system error tracking</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Filter Buttons */}
          <div className="flex gap-2">
            {['ALL', 'ERROR', 'WARNING', 'INFO'].map(level => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                  filter === level
                    ? 'bg-indigo-500 text-white shadow-lg'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          
          <div className="bg-indigo-500 text-white px-4 py-2 rounded-lg font-bold">
            {filteredLogs.length}
          </div>
        </div>
      </div>
      
      {filteredLogs.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-xl text-slate-300 font-semibold">No logs yet</p>
          <p className="text-slate-400 mt-2">Inject a failure to generate runtime logs</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-700">
          <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-800/80 sticky top-0 backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Level
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Message
                  </th>
                </tr>
              </thead>
              <tbody className="bg-slate-900/50 divide-y divide-slate-700/50">
                {filteredLogs.map((log, index) => {
                  const style = getLevelStyle(log.level);
                  return (
                    <tr 
                      key={log.id} 
                      className="hover:bg-slate-700/30 transition-colors"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 font-mono">
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-bold rounded-lg border ${style.bg} ${style.text} ${style.border}`}>
                          <span>{style.icon}</span>
                          {log.level}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-400 font-mono font-semibold">
                        {log.source}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">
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
      
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live streaming • Auto-refresh: 5s</span>
        </div>
        <span>Showing {filteredLogs.length} of {logs.length} logs</span>
      </div>
    </div>
  );
};

export default LogsTable;
