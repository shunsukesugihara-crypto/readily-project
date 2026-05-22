import { useState, useEffect } from 'react';
import Header from './components/Header';
import AuditInput from './components/AuditInput';
import AuditResults from './components/AuditResults';
import AuditHistory from './components/AuditHistory';
import ApiKeyModal from './components/ApiKeyModal';
import { runAudit } from './api/audit';

const STORAGE_KEY = 'openai_api_key';

export default function App() {
  const [view, setView] = useState('audit');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || '');
  const [showKeyModal, setShowKeyModal] = useState(false);

  // Show modal on first load if no key saved
  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setShowKeyModal(true);
    }
  }, []);

  const saveApiKey = (key) => {
    localStorage.setItem(STORAGE_KEY, key);
    setApiKey(key);
    setShowKeyModal(false);
  };

  const handleAudit = async (formData) => {
    if (!apiKey) {
      setShowKeyModal(true);
      return;
    }
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const data = await runAudit(formData);
      setResults(data);
      setTimeout(() => {
        document.getElementById('audit-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Something went wrong. Check that the backend is running and your API key is valid.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {showKeyModal && (
        <ApiKeyModal
          onSave={saveApiKey}
          onClose={apiKey ? () => setShowKeyModal(false) : null}
          initialKey={apiKey}
        />
      )}

      <Header
        view={view}
        setView={setView}
        hasApiKey={!!apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {view === 'audit' ? (
          <>
            <AuditInput onSubmit={handleAudit} loading={loading} />

            {error && (
              <div className="mt-6 p-4 bg-red-900/25 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            {loading && (
              <div className="mt-16 flex flex-col items-center gap-4 text-gray-400">
                <div className="relative w-14 h-14">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-700" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-sky-500 animate-spin" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-gray-300">AI is analyzing compliance gaps...</p>
                  <p className="text-sm text-gray-500 mt-1">This typically takes 5–15 seconds</p>
                </div>
              </div>
            )}

            {results && (
              <div id="audit-results">
                <AuditResults results={results} />
              </div>
            )}
          </>
        ) : (
          <AuditHistory />
        )}
      </main>
    </div>
  );
}
