export function StatusBadge({ status }) {
  const styles = {
    Compliant: 'bg-green-500/15 text-green-400 border border-green-500/25',
    Partial: 'bg-amber-500/15 text-amber-400 border border-amber-500/25',
    'Non-Compliant': 'bg-red-500/15 text-red-400 border border-red-500/25',
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${
        styles[status] || styles['Partial']
      }`}
    >
      {status}
    </span>
  );
}

export function SeverityBadge({ severity }) {
  const styles = {
    Critical: 'bg-red-500/15 text-red-400',
    High: 'bg-orange-500/15 text-orange-400',
    Medium: 'bg-amber-500/15 text-amber-400',
    Low: 'bg-blue-500/15 text-blue-400',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-xs font-semibold ${
        styles[severity] || styles['Medium']
      }`}
    >
      {severity}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const styles = {
    Immediate: 'bg-red-500/15 text-red-400',
    'Short-term': 'bg-amber-500/15 text-amber-400',
    'Long-term': 'bg-blue-500/15 text-blue-400',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-xs font-medium ${
        styles[priority] || styles['Short-term']
      }`}
    >
      {priority}
    </span>
  );
}
