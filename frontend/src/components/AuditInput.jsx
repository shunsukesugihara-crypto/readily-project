import { useState } from 'react';
import { Play, Sparkles, FileText } from 'lucide-react';

const MOCK_REGULATION = `CMS TELEHEALTH SERVICES COVERAGE GUIDELINES (Mock — Demo Data)
Section 1834(m) — Medicare Telehealth Services

1. ELIGIBLE PRACTITIONERS
Telehealth services may only be furnished by physicians, nurse practitioners, physician assistants, clinical nurse specialists, certified registered nurse anesthetists, clinical psychologists, clinical social workers, and registered dietitians.

2. GEOGRAPHIC REQUIREMENTS
Medicare telehealth services are limited to beneficiaries in Health Professional Shortage Areas (HPSAs) and rural areas as defined by the Office of Management and Budget. As of 2023, home-based telehealth for mental health is permitted regardless of geographic location.

3. INFORMED CONSENT
Prior to any telehealth visit, the provider MUST obtain documented written or verbal consent from the patient. Consent must be recorded in the patient's medical record and renewed annually.

4. TECHNOLOGY REQUIREMENTS
All telehealth sessions must use HIPAA-compliant video platforms with end-to-end encryption. Audio-only visits are permitted only for established patients with documented inability to access video technology.

5. DOCUMENTATION STANDARDS
Telehealth visits must meet the same documentation standards as in-person visits and must include: (a) patient location at time of service, (b) technology platform used, (c) confirmation that consent was obtained, and (d) clinical notes equivalent to in-person standards.

6. BILLING REQUIREMENTS
Claims must use modifier "95" for synchronous telehealth. Place of service code "02" (non-home) or "10" (patient home) must be applied as appropriate.

7. FRAUD PREVENTION
Providers must implement a telehealth compliance monitoring program with quarterly audits of telehealth claims, documentation reviews, and annual staff training on telehealth billing regulations.`;

const MOCK_POLICY = `INTERNAL TELEHEALTH SERVICES POLICY
HealthPlan Operations Division — Policy #TP-2023-04

OVERVIEW
Our organization offers telehealth services to expand patient access to care. This policy outlines our approach to virtual care delivery.

ELIGIBLE PROVIDERS
Telehealth services may be provided by licensed physicians and nurse practitioners within our network.

PATIENT ACCESS
We offer telehealth to all patients across all geographic areas served by our health plan, without restriction.

CONSENT PROCESS
Patients are informed about the telehealth process verbally at the start of their visit. Our staff explains what to expect during the session.

TECHNOLOGY PLATFORM
We use our proprietary video conferencing platform for all telehealth services. Audio-only calls are available upon patient request.

DOCUMENTATION
Providers should document telehealth visits in the patient's EHR using standard clinical notes completed after the visit.

BILLING
All telehealth claims are submitted using our standard billing codes. The Finance team manages specific billing modifiers.

COMPLIANCE
Our compliance team reviews telehealth practices on an annual basis.`;

export default function AuditInput({ onSubmit, loading }) {
  const [regulationTitle, setRegulationTitle] = useState('');
  const [regulationText, setRegulationText] = useState('');
  const [policyText, setPolicyText] = useState('');

  const loadDemo = () => {
    setRegulationTitle('CMS Telehealth Services Coverage Guidelines 2023');
    setRegulationText(MOCK_REGULATION);
    setPolicyText(MOCK_POLICY);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!regulationText.trim() || !policyText.trim()) return;
    onSubmit({
      regulation_title: regulationTitle.trim() || 'Unnamed Regulation',
      regulation_text: regulationText,
      internal_policy_text: policyText,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Compliance Gap Analysis</h1>
          <p className="text-gray-400 mt-1 text-sm">
            Paste a regulatory document and your internal policy — the AI does the rest.
          </p>
        </div>
        <button
          type="button"
          onClick={loadDemo}
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl border border-gray-700 transition-all"
        >
          <Sparkles className="w-4 h-4 text-sky-400" />
          Load Demo
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={regulationTitle}
          onChange={(e) => setRegulationTitle(e.target.value)}
          placeholder="Regulation title (e.g., CMS Telehealth Guidelines 2023)"
          className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-sky-500/70 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5 text-sky-500" />
            Regulatory Document
          </label>
          <textarea
            value={regulationText}
            onChange={(e) => setRegulationText(e.target.value)}
            placeholder="Paste the CMS guideline, federal regulation, or state rule here..."
            className="flex-1 min-h-72 bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-sky-500/70 resize-none transition-colors font-mono leading-relaxed"
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            Internal Policy
          </label>
          <textarea
            value={policyText}
            onChange={(e) => setPolicyText(e.target.value)}
            placeholder="Paste your organization's internal policy document here..."
            className="flex-1 min-h-72 bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-sky-500/70 resize-none transition-colors font-mono leading-relaxed"
            required
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          Powered by GPT-4o-mini · Results saved to audit history
        </p>
        <button
          type="submit"
          disabled={loading || !regulationText.trim() || !policyText.trim()}
          className="flex items-center gap-2 px-8 py-3 bg-sky-600 hover:bg-sky-500 active:bg-sky-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all text-sm shadow-lg shadow-sky-900/20"
        >
          <Play className="w-4 h-4" />
          {loading ? 'Analyzing...' : 'Run AI Audit'}
        </button>
      </div>
    </form>
  );
}
