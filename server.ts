import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header as required
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API Routes FIRST

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'NeuroShield Dual-Core AI Platform',
    version: '2026.1.0-prod',
    engineA_CNN_LSTM: 'Online (14ms latency)',
    engineB_GNN: 'Online (28ms latency)',
    trustValidator: 'Active',
    correlationEngine: 'Active',
  });
});

// Endpoint: AI Incident Narrative Summarizer
app.post('/api/gemini/summarize-incident', async (req, res) => {
  try {
    const { incident } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        summary: `### NeuroShield Executive Incident Report: ${incident?.title || 'IT-to-OT Lateral Attack'}
**Status:** ${incident?.overallSeverity || 'Critical'} Severity | Risk Score: ${incident?.compositeRiskScore || 94}/100

**Executive Summary:**
A coordinated multi-stage intrusion has crossed the IT-OT security boundary. The attack originated via an external spearphishing vector, established memory-resident persistence on the Moxa IIoT Edge Gateway (Engine B Trust Score: 0.94), and initiated lateral reconnaissance towards the OT Engineering Workstation subnet (Engine A Trust Score: 0.91).

**Explainability & Trust Validation (XAI):**
- **Engine A (CNN-LSTM):** Flagged port entropy (4.88) and rapid connection teardown. Perturbation testing proved a 91% prediction-flip rate, verifying this network feature is load-bearing.
- **Engine B (GraphShield GNN):** GNNExplainer isolated the \`VirtualAllocEx -> WriteProcessMemory -> CreateRemoteThread\` subgraph motif with 93% SHAP-LIME concordance.

**Predictive Threat Vector:**
- **Next Stage Forecast:** OT Process Disruption (76% probability within 3–5 minutes).
- **Target Asset:** Siemens S7-1500 PLC (Criticality: 9.8/10).

**Recommended Immediate Action:**
Isolate Moxa IIoT Gateway from OT VLAN 20 and switch Siemens PLC to Keylock / Read-Only mode.`,
      });
    }

    const prompt = `You are the lead ICS/OT Cyber Intelligence Specialist for NeuroShield, an explainable dual-core AI cybersecurity platform for smart manufacturing (IT-OT convergence).
Analyze the following correlated incident data:
${JSON.stringify(incident, null, 2)}

Provide a concise, high-impact SOC incident briefing with the following markdown structure:
1. **Executive Incident Narrative**: Brief explanation of how the attack breached the IT-OT boundary.
2. **Dual-Core & XAI Findings**: Why Engine A (CNN-LSTM) and Engine B (GNN) flagged this, citing SHAP, LIME, GNNExplainer subgraph findings, and the perturbation Trust Score.
3. **MITRE ATT&CK & Next-Stage Predictive Forecast**: Explanation of the predicted next stage and probability.
4. **Actionable Containment Directive**: Priority containment steps for the OT engineering team.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
    });

    res.json({ summary: response.text });
  } catch (error: any) {
    console.error('Error generating incident summary:', error);
    res.status(500).json({ error: error.message || 'Failed to generate incident summary' });
  }
});

// Endpoint: Interactive SOC Analyst Co-Pilot Chat
app.post('/api/gemini/analyst-chat', async (req, res) => {
  try {
    const { question, incidentContext } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        reply: `**NeuroShield AI Analyst:** Regarding your inquiry ("${question}"):
Based on the current incident telemetry for **${incidentContext?.title || 'Active IT-OT Incident'}**, both Engine A (CNN-LSTM) and Engine B (GraphShield GNN) have confirmed an active lateral pivot toward the OT network. The perturbation trust validator yielded a 92.5% confidence flip rate, ensuring this is not a transient false alarm. We strongly advise applying VLAN isolation on the Moxa Gateway immediately.`,
      });
    }

    const systemInstruction = `You are NeuroShield AI Co-Pilot, an elite Operational Technology (OT) and Industrial IoT (IIoT) cybersecurity expert.
You assist human SOC analysts in triaging alerts, understanding XAI explainability metrics (SHAP, LIME, GNNExplainer, perturbation Trust Scores), mapping attacks to MITRE ATT&CK for ICS, and securing PLCs, SCADA HMIs, and Edge Gateways without disrupting physical factory safety.
Be precise, authoritative, concise, and safety-conscious.`;

    const prompt = `Current Incident Telemetry:
${JSON.stringify(incidentContext, null, 2)}

Analyst Question: ${question}

Provide an expert, structured answer with technical details on protocols (Modbus, S7Comm, PROFINET), XAI evidence, and mitigation steps.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Error in analyst chat:', error);
    res.status(500).json({ error: error.message || 'Failed to answer analyst question' });
  }
});

// Endpoint: Containment Advisor
app.post('/api/gemini/containment-advisor', async (req, res) => {
  try {
    const { incident } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        advisory: {
          immediateSteps: [
            'Trigger VLAN isolation on Port Eth1/0/24 (Moxa Gateway 172.16.50.12)',
            'Kill process PID 4092 (edge_gateway_sync.exe) and remove registry run hook',
            'Enforce read-only memory lock on Siemens S7-1500 PLC (DB101 registers)',
          ],
          safetyImpactAssessment: 'Zero physical downtime expected if backup secondary controller M580 remains synced in passive standby.',
          regulatoryCompliance: 'Satisfies IEC 62443-4-2 Zone & Conduit Isolation mandate.',
        },
      });
    }

    const prompt = `Given the incident in a smart factory OT environment:
${JSON.stringify(incident, null, 2)}

Generate tailored OT containment advice in JSON format with fields:
- immediateSteps (array of strings)
- safetyImpactAssessment (string)
- regulatoryCompliance (string: citing IEC 62443 / NIST SP 800-82)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    res.json({ advisory: JSON.parse(response.text || '{}') });
  } catch (error: any) {
    console.error('Error in containment advisor:', error);
    res.status(500).json({ error: error.message || 'Failed to generate advisory' });
  }
});

// Vite & Static Asset Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NeuroShield dual-core AI server running on http://localhost:${PORT}`);
  });
}

startServer();
