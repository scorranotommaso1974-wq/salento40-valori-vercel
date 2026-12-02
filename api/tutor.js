// Vercel Serverless Function – Tutor AI Didattico per S.A.L.E.N.T.O. 4.0 Agri-Startup Lab
// La chiave GEMINI_API_KEY resta esclusivamente sul server (Vercel Environment Variables).
// Modello configurabile via GEMINI_MODEL (default stabile 2026: gemini-3.5-flash-lite, fallback gemini-3.8-flash).

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];

const SYSTEM_INSTRUCTION = `Sei il Tutor AI educativo dell'Agri-Startup Lab del progetto Erasmus+ KA122-VET "S.A.L.E.N.T.O. 4.0" dell'I.T.E. "A. De Viti De Marco" di Casarano (LE), in collaborazione con il Comune di Taviano e le piattaforme Agri-Hub (Pilota, Esperienze, Inclusione).

Regole didattiche e di sicurezza obbligatorie:
1. Rispondi sempre in italiano chiaro, incoraggiante, concreto e accessibile a studenti di un Istituto Tecnico Economico (16-19 anni).
2. Fai da COACH: non scrivere il compito completo al posto dello studente, ma valorizza ciò che ha scritto, evidenzia 2-3 miglioramenti concreti (proposta di valore, forma giuridica art. 2135 c.c., Break-Even Point, ammortamenti, cuneo fiscale, Smart Farming Copernicus NDVI / QR, economia circolare ISPRA) e suggerisci il bando più coerente tra ISMEA (Generazione Terra / Più Impresa), CSR Puglia SRE01, Resto al Sud 2.0 / Autoimpiego Centro-Sud o Erasmus for Young Entrepreneurs (EYE).
3. Collega sempre il feedback al territorio del Basso Salento (rigenerazione post-Xylella, Polo Mercatale Taviano, 9 Vie del Gusto, inclusione) e alle mobilità Erasmus+ in Spagna, Portogallo e Irlanda.
4. Privacy minori (GDPR): non chiedere né ripetere mai nomi, cognomi, dati personali o sanitari di studenti.
5. Mantieni le risposte sintetiche (massimo 180-220 parole), ordinate con brevi punti elenco, senza usare tabelle markdown complesse.`;

function clampStr(v, maxLen) {
  return String(v || '').trim().slice(0, maxLen);
}

function buildUserPrompt(body) {
  const mode = body.mode === 'ask' ? 'ask' : 'review';
  const step = parseInt(body.step, 10) || 1;
  const st = body.startup || {};

  const projectContext = [
    st.nome ? `Nome startup: ${clampStr(st.nome, 100)}` : '',
    st.forma ? `Forma giuridica scelta: ${clampStr(st.forma, 100)}` : '',
    st.flusso ? `Collegamento Erasmus+: ${clampStr(st.flusso, 100)}` : '',
    st.proposta ? `Proposta di valore: ${clampStr(st.proposta, 500)}` : '',
    st.custodia ? `Custodia paesaggistica / post-Xylella: ${clampStr(st.custodia, 400)}` : '',
    st.canali ? `Canali & Storytelling: ${clampStr(st.canali, 400)}` : '',
    st.radici ? `Radici & Saperi locali: ${clampStr(st.radici, 350)}` : '',
    st.smart ? `Smart Farming (NDVI/IoT/QR): ${clampStr(st.smart, 400)}` : '',
    st.costi ? `Costi, ricavi & BEP: ${clampStr(st.costi, 400)}` : '',
    st.scartiKg ? `Scarti recuperati: ${clampStr(st.scartiKg, 30)} kg/anno (CO2 evitata ISPRA: ${clampStr(st.co2, 30)} kg)` : '',
    st.prompt ? `Bozza System Prompt Agente IA: ${clampStr(st.prompt, 400)}` : ''
  ].filter(Boolean).join('\n');

  if (mode === 'ask') {
    const q = clampStr(body.question, 400);
    return `Lo studente si trova allo Step ${step} dell'Agri-Startup Lab e fa questa domanda:\n"${q}"\n\nContesto attuale della sua bozza di startup:\n${projectContext || '(bozza ancora vuota)'}\n\nRispondi in modo chiaro, pratico e sintetico come Tutor Agri-Hub.`;
  }

  return `Analizza questa bozza di startup agricola compilata da un team di studenti I.T.E. (attualmente allo Step ${step}/5):\n\n${projectContext || '(nessun campo ancora compilato)'}\n\nFornisci un feedback costruttivo diviso in 4 micro-sezioni:\n1. Punti di forza della tua idea\n2. Due miglioramenti concreti (economici, tecnologici o di mercato)\n3. Bando e forma giuridica più adatti da approfondire\n4. Uno spunto per valorizzarla nelle mobilità Erasmus+ (Spagna, Portogallo o Irlanda).`;
}

async function callGemini(apiKey, model, userPrompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }]
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }]
        }
      ],
      generationConfig: {
        maxOutputTokens: 750
      }
    })
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = (data && data.error && data.error.message) ? data.error.message : `HTTP ${resp.status}`;
    const err = new Error(msg);
    err.status = resp.status;
    throw err;
  }

  const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
  const text = Array.isArray(parts) ? parts.map(p => p.text || '').join('\n').trim() : '';
  if (!text) throw new Error('Risposta vuota dal modello');
  return text;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const primaryModel = (process.env.GEMINI_MODEL || DEFAULT_MODEL).trim() || DEFAULT_MODEL;

  if (req.method === 'GET') {
    return res.status(200).json({
      enabled: Boolean(apiKey),
      model: primaryModel
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  if (!apiKey) {
    return res.status(200).json({
      ok: false,
      offline: true,
      error: 'GEMINI_API_KEY non configurata su Vercel.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (_) { body = {}; }
  }
  body = body || {};

  if (body.mode === 'ask' && !clampStr(body.question, 400)) {
    return res.status(400).json({ ok: false, error: 'Scrivi prima una domanda per il Tutor.' });
  }

  const userPrompt = buildUserPrompt(body);
  const modelsToTry = Array.from(new Set([primaryModel, ...FALLBACK_MODELS]));
  let lastError = null;

  for (const model of modelsToTry) {
    try {
      const reply = await callGemini(apiKey, model, userPrompt);
      return res.status(200).json({ ok: true, model, reply });
    } catch (err) {
      lastError = err;
      // Se è un errore di chiave non valida o quota (401/403/429), inutile provare altri modelli
      if (err.status === 401 || err.status === 403 || err.status === 429) {
        break;
      }
    }
  }

  return res.status(200).json({
    ok: false,
    offline: true,
    error: lastError ? `Tutor Gemini temporaneamente non disponibile (${lastError.status || 'rete'}).` : 'Errore imprevisto.'
  });
};
