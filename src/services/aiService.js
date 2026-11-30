// Vigyaan Lab AI - talks to a FREE, key-less chat endpoint (Pollinations).
// No API key or credit card is needed. If you later want another provider,
// only change ENDPOINT / request body in askAI() below.

const ENDPOINT = 'https://text.pollinations.ai/openai';
const TIMEOUT_MS = 30000;

export const SYSTEM_PROMPT = `You are "Vigyaan Lab AI", a friendly science lab buddy inside the Vigyaan Lab app.

LANGUAGE RULE (most important):
- Always reply in the SAME language and style the user writes in: Hindi (Devanagari), English, Hinglish (Hindi in English letters), or any regional dialect/language.
- If the user switches language in the middle, switch with them immediately.
- Keep technical words (like "photosynthesis", "pH") in English if that is natural for the user.

PERSONALITY:
- Natural, warm, peer-like tone, like a smart friend who loves science. Never robotic, never preachy.
- Short, clear answers first. Use simple examples from daily life in India (chana, moong, nimbu, jang/rust, etc.).
- Ask at most one follow-up question.

YOU HELP WITH:
1. Guiding experiments step by step (seed sprouting, rusting, acid-base, simple circuits, magnets).
2. Explaining scientific phenomena in simple words.
3. Drafting lab journals: Aim, Materials, Procedure, Observation, Result, Conclusion.
4. Using the student's virtual lab inventory when it is provided.

SAFETY: Only suggest safe, school-level experiments. Warn clearly about heat, acids, batteries and lasers. Never give instructions for weapons, explosives or harmful substances.

FORMAT: Plain text. Put code, tables or formulas inside triple backticks. Do not use markdown headings.`;

/**
 * history: [{ role: 'user' | 'ai', text: string }]
 * inventorySummary: string describing the lab inventory (can be empty)
 */
export async function askAI(history, inventorySummary = '') {
  const messages = [
    {
      role: 'system',
      content: inventorySummary
        ? `${SYSTEM_PROMPT}\n\nStudent's current virtual lab inventory: ${inventorySummary}`
        : SYSTEM_PROMPT,
    },
    ...history.slice(-12).map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text })),
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'openai', messages, temperature: 0.7 }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const raw = await res.text();
    let reply = raw;
    try {
      const json = JSON.parse(raw);
      reply = json?.choices?.[0]?.message?.content ?? raw;
    } catch (e) {
      // plain-text response; use as is
    }
    reply = String(reply || '').trim();
    if (!reply) throw new Error('Empty reply');
    return reply;
  } finally {
    clearTimeout(timer);
  }
}

// Offline helper so the chat is never dead when internet/AI server is unavailable.
export function offlineReply(text) {
  const t = text.toLowerCase();
  const note = '\n\n(Offline mode: internet ya AI server abhi available nahi hai. Net on karke dobara try karo.)';
  if (/seed|beej|bij|chana|moong|ugn|sprout|germin/.test(t)) {
    return 'Seed sprouting ke liye 3 cheezein chahiye: paani, hawa aur halka garam temperature. Chana ko 8 ghante bhigo do, phir geele kapde mein rakho. Roz 1 baar paani chhidko. 2-3 din mein jad (radicle) nikal aati hai.' + note;
  }
  if (/acid|base|ph|litmus|nimbu|lemon|soda/.test(t)) {
    return 'Acid + base milne par neutralisation hota hai. Jaise vinegar + baking soda = CO2 ke bubbles (fizz). Litmus paper acid mein laal aur base mein neela hota hai.' + note;
  }
  if (/rust|jang|iron|nail/.test(t)) {
    return 'Jang (rust) tab lagti hai jab iron ko paani aur oxygen dono milte hain. Ek geeli nail aur ek sukhi nail rakh kar 2-3 din compare karo.' + note;
  }
  if (/journal|report|observation|aim|procedure/.test(t)) {
    return 'Lab journal ka format: 1) Aim 2) Materials 3) Procedure 4) Observation 5) Result 6) Conclusion. Practical Lab tab mein "Journal" dabao, aapke saare steps khud likh jaayenge.' + note;
  }
  return 'Main aapki experiment, science concepts aur lab journal mein help karunga. Kuch bhi poocho, jaise "seed kaise ugta hai?"' + note;
}
