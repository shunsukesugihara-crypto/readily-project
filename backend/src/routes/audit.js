const express = require('express');
const { runComplianceAudit } = require('../lib/openai');

function createRouter(prisma) {
  const router = express.Router();

  router.post('/audit', async (req, res) => {
    try {
      const { regulation_title, regulation_text, internal_policy_text } = req.body;

      if (!regulation_text || !internal_policy_text) {
        return res.status(400).json({ error: 'regulation_text and internal_policy_text are required' });
      }

      const apiKey = req.headers['x-openai-key'] || process.env.OPENAI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: 'No OpenAI API key provided. Enter your key via the "Add key" button in the app.',
        });
      }

      const result = await runComplianceAudit(regulation_text, internal_policy_text, apiKey);

      const audit = await prisma.audit.create({
        data: {
          regulation_title: regulation_title || 'Untitled Regulation',
          regulation_text,
          internal_policy_text,
          compliance_score: result.compliance_score,
          status: result.status,
          gaps_found: JSON.stringify(result.critical_gaps || []),
          remediation_steps: JSON.stringify(result.remediation_steps || []),
          summary: result.summary || '',
        },
      });

      res.json({
        id: audit.id,
        compliance_score: result.compliance_score,
        status: result.status,
        summary: result.summary,
        critical_gaps: result.critical_gaps,
        remediation_steps: result.remediation_steps,
        created_at: audit.created_at,
      });
    } catch (err) {
      console.error('Audit error:', err);
      const msg = err?.status === 401
        ? 'Invalid OpenAI API key. Please check your key and try again.'
        : err.message || 'Internal server error';
      res.status(err?.status === 401 ? 401 : 500).json({ error: msg });
    }
  });

  router.get('/audits', async (req, res) => {
    try {
      const audits = await prisma.audit.findMany({
        orderBy: { created_at: 'desc' },
        select: {
          id: true,
          regulation_title: true,
          compliance_score: true,
          status: true,
          summary: true,
          gaps_found: true,
          remediation_steps: true,
          created_at: true,
        },
      });

      res.json(
        audits.map((a) => ({
          ...a,
          critical_gaps: JSON.parse(a.gaps_found),
          remediation_steps: JSON.parse(a.remediation_steps),
        }))
      );
    } catch (err) {
      console.error('History error:', err);
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  });

  router.get('/audits/:id', async (req, res) => {
    try {
      const audit = await prisma.audit.findUnique({
        where: { id: parseInt(req.params.id) },
      });

      if (!audit) return res.status(404).json({ error: 'Audit not found' });

      res.json({
        ...audit,
        critical_gaps: JSON.parse(audit.gaps_found),
        remediation_steps: JSON.parse(audit.remediation_steps),
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}

module.exports = createRouter;
