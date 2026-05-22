const OpenAI = require('openai');

async function runComplianceAudit(regulationText, policyText, apiKey) {
  const client = new OpenAI({ apiKey });

  const prompt = `You are a Senior Healthcare Compliance Officer with 20+ years of experience in Medicare/Medicaid regulations, HIPAA, and CMS guidelines.

Perform a rigorous gap analysis comparing the INTERNAL POLICY against the REGULATORY REQUIREMENTS below.

REGULATORY TEXT:
${regulationText}

INTERNAL POLICY:
${policyText}

Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):
{
  "compliance_score": <integer 0-100, where 100 is fully compliant>,
  "status": "<exactly one of: Compliant, Partial, Non-Compliant>",
  "summary": "<2-3 sentence executive summary of the compliance state>",
  "critical_gaps": [
    {
      "id": <number>,
      "title": "<short descriptive title of the gap>",
      "regulatory_requirement": "<the specific requirement from the regulation>",
      "policy_gap": "<what is missing, incorrect, or insufficient in the internal policy>",
      "severity": "<exactly one of: Critical, High, Medium, Low>"
    }
  ],
  "remediation_steps": [
    {
      "id": <number>,
      "step": "<specific, actionable step to achieve compliance>",
      "priority": "<exactly one of: Immediate, Short-term, Long-term>",
      "gap_addressed": "<the gap title this step addresses>"
    }
  ]
}`;

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.2,
    response_format: { type: 'json_object' },
  });

  return JSON.parse(completion.choices[0].message.content);
}

module.exports = { runComplianceAudit };
