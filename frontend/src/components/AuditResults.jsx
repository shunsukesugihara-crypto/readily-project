import { CheckCircle2, AlertTriangle, TrendingUp, FileSearch } from 'lucide-react';
import CircularProgress from './CircularProgress';
import { StatusBadge, PriorityBadge } from './StatusBadge';
import GapCard from './GapCard';

export default function AuditResults({ results }) {
  const { compliance_score, status, summary, critical_gaps = [], remediation_steps = [] } = results;

  const criticalCount = critical_gaps.filter((g) => g.severity === 'Critical').length;
  const highCount = critical_gaps.filter((g) => g.severity === 'High').length;
  const otherCount = critical_gaps.filter(
    (g) => g.severity !== 'Critical' && g.severity !== 'High'
  ).length;

  return (
    <div className="mt-10 space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 pt-6 border-t border-gray-800">
        <FileSearch className="w-5 h-5 text-sky-400" />
        <h2 className="text-xl font-bold text-white">Audit Results</h2>
      </div>

      {/* Score card */}
      <div className="bg-gray-800/50 border border-gray-700/80 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <CircularProgress score={compliance_score} />
          <p className="text-xs text-gray-500 font-medium">Compliance Score</p>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <h3 className="text-xl font-bold text-white">Overall Assessment</h3>
            <StatusBadge status={status} />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">{summary}</p>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-red-400">{criticalCount}</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">Critical</p>
            </div>
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-orange-400">{highCount}</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">High</p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-amber-400">{otherCount}</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">Med / Low</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gaps */}
      {critical_gaps.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-semibold text-white">
              Compliance Gaps
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({critical_gaps.length} found)
              </span>
            </h3>
          </div>
          <div className="space-y-2">
            {critical_gaps.map((gap, i) => (
              <GapCard key={gap.id ?? i} gap={gap} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Remediation */}
      {remediation_steps.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold text-white">
              Remediation Roadmap
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({remediation_steps.length} actions)
              </span>
            </h3>
          </div>
          <div className="space-y-3">
            {remediation_steps.map((step, i) => (
              <div
                key={step.id ?? i}
                className="flex gap-4 bg-gray-800/40 border border-gray-700/80 rounded-xl p-5"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-sky-500/15 text-sky-400 rounded-full flex items-center justify-center text-sm font-bold border border-sky-500/20">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <PriorityBadge priority={step.priority} />
                    <span className="text-xs text-gray-500 truncate">{step.gap_addressed}</span>
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">{step.step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
