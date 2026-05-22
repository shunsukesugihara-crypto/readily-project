import { useState } from 'react';
import { ChevronDown, AlertTriangle } from 'lucide-react';
import { SeverityBadge } from './StatusBadge';

const severityColor = {
  Critical: 'text-red-400',
  High: 'text-orange-400',
  Medium: 'text-amber-400',
  Low: 'text-blue-400',
};

export default function GapCard({ gap, index }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="border border-gray-700/80 rounded-xl overflow-hidden bg-gray-800/40">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-700/20 transition-colors text-left gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <AlertTriangle
            className={`w-4 h-4 flex-shrink-0 ${severityColor[gap.severity] || 'text-amber-400'}`}
          />
          <span className="font-medium text-white text-sm truncate">{gap.title}</span>
          <SeverityBadge severity={gap.severity} />
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-gray-700/50 space-y-4 pt-4">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Regulatory Requirement
            </p>
            <div className="text-sm text-gray-300 leading-relaxed bg-sky-950/40 p-3 rounded-lg border-l-2 border-sky-500/60">
              {gap.regulatory_requirement}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Policy Gap
            </p>
            <div className="text-sm text-red-300/90 leading-relaxed bg-red-950/30 p-3 rounded-lg border-l-2 border-red-500/60">
              {gap.policy_gap}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
