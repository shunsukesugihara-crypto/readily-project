import { useEffect, useState } from 'react';
import { Clock, RefreshCw, ChevronDown } from 'lucide-react';
import { getAudits } from '../api/audit';
import { StatusBadge } from './StatusBadge';
import AuditResults from './AuditResults';

export default function AuditHistory() {
  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setAudits(await getAudits());
    } catch (e) {
      setError('Could not connect to the backend. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Audit History</h1>
          <p className="text-gray-400 mt-1 text-sm">Review previously run compliance audits.</p>
        </div>
        <button
          onClick={load}
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl border border-gray-700 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-900/30 border border-red-500/30 rounded-xl text-red-400 text-sm mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-500 gap-3">
          <RefreshCw className="w-5 h-5 animate-spin" />
          Loading audits...
        </div>
      ) : audits.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-gray-700 rounded-2xl gap-4 text-center">
          <Clock className="w-10 h-10 text-gray-600" />
          <div>
            <p className="text-gray-300 font-medium">No audits yet</p>
            <p className="text-gray-500 text-sm mt-1">Run your first audit to see results here.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {audits.map((audit) => (
            <div
              key={audit.id}
              className="bg-gray-800/50 border border-gray-700/80 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpanded(expanded === audit.id ? null : audit.id)}
                className="w-full flex items-center gap-4 px-6 py-5 hover:bg-gray-700/20 transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">{audit.regulation_title}</p>
                  {audit.summary && (
                    <p className="text-gray-500 text-xs mt-1 line-clamp-1">{audit.summary}</p>
                  )}
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span
                    className={`text-xl font-bold tabular-nums ${
                      audit.compliance_score >= 75
                        ? 'text-green-400'
                        : audit.compliance_score >= 50
                        ? 'text-amber-400'
                        : 'text-red-400'
                    }`}
                  >
                    {audit.compliance_score}
                  </span>
                  <StatusBadge status={audit.status} />
                  <span className="text-gray-500 text-xs w-24 text-right">
                    {new Date(audit.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                      expanded === audit.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {expanded === audit.id && (
                <div className="px-6 pb-6 border-t border-gray-700/50">
                  <AuditResults results={audit} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
