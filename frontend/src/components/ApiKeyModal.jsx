import { useState } from 'react';
import { Key, Eye, EyeOff, ExternalLink, X } from 'lucide-react';

export default function ApiKeyModal({ onSave, onClose, initialKey = '' }) {
  const [key, setKey] = useState(initialKey);
  const [show, setShow] = useState(false);

  const handleSave = () => {
    const trimmed = key.trim();
    if (trimmed) onSave(trimmed);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sky-500/20 rounded-xl flex items-center justify-center">
              <Key className="w-5 h-5 text-sky-400" />
            </div>
            <h2 className="text-lg font-bold text-white">OpenAI API Key</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <p className="text-sm text-gray-400 mt-3 mb-5 leading-relaxed">
          Your key is stored only in your browser and sent directly to OpenAI — it never touches
          this server.
        </p>

        <div className="relative mb-3">
          <input
            type={show ? 'text' : 'password'}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            placeholder="sk-..."
            autoFocus
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-500/70 transition-colors font-mono"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <a
          href="https://platform.openai.com/api-keys"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition-colors mb-6"
        >
          <ExternalLink className="w-3 h-3" />
          Get a free API key from OpenAI
        </a>

        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className="w-full py-3 bg-sky-600 hover:bg-sky-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all text-sm"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
