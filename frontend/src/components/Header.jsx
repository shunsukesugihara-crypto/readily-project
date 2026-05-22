import { ShieldCheck, ClipboardList, Plus, Key } from 'lucide-react';

export default function Header({ view, setView, hasApiKey, onOpenKeyModal }) {
  return (
    <header className="border-b border-gray-800 bg-gray-900/60 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-sky-500/20 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-sky-400" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-white text-base tracking-tight">Readily</span>
            <span className="text-xs text-gray-500">Compliance Audit Copilot</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <nav className="flex gap-1 bg-gray-800/50 p-1 rounded-xl border border-gray-700/50">
            <button
              onClick={() => setView('audit')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'audit'
                  ? 'bg-sky-500/20 text-sky-300 shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              New Audit
            </button>
            <button
              onClick={() => setView('history')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'history'
                  ? 'bg-sky-500/20 text-sky-300 shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              History
            </button>
          </nav>

          <button
            onClick={onOpenKeyModal}
            title="API Key settings"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all ${
              hasApiKey
                ? 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20'
                : 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20 animate-pulse'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            {hasApiKey ? 'Key set' : 'Add key'}
          </button>
        </div>
      </div>
    </header>
  );
}
