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
 * Fast path: short prompt, short history, one quick retry through a second free route.
 */
const FAST_RULE = '\n\nSPEED RULE: keep answers under 120 words unless the student asks for more detail. Start with the answer. No long introductions.';
async function withTimeout(url, options, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try { return await fetch(url, { ...options, signal: controller.signal }); } finally { clearTimeout(timer); }
}
export async function askAI(history, inventorySummary = '') {
  const system = (inventorySummary ? `${SYSTEM_PROMPT}\n\nStudent's current virtual lab inventory: ${inventorySummary}` : SYSTEM_PROMPT) + FAST_RULE;
  const recent = history.slice(-6).map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));
  // 1) normal chat route
  try {
    const res = await withTimeout(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'openai', messages: [{ role: 'system', content: system }, ...recent], temperature: 0.6, max_tokens: 450 }) }, 14000);
    if (res.ok) {
      const raw = await res.text();
      let reply = raw;
      try { const json = JSON.parse(raw); reply = (json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || raw; } catch (e) { /* plain text */ }
      reply = String(reply || '').trim();
      if (reply) return reply;
    }
  } catch (e) { /* try the second route */ }
  // 2) simple text route (often faster when the first one is busy)
  const last = recent.length ? recent[recent.length - 1].content : '';
  const url = `https://text.pollinations.ai/${encodeURIComponent(last.slice(0, 900))}?system=${encodeURIComponent(system.slice(0, 1500))}`;
  const res2 = await withTimeout(url, { method: 'GET' }, 14000);
  if (!res2.ok) throw new Error(`Server error ${res2.status}`);
  const text = String(await res2.text()).trim();
  if (!text) throw new Error('Empty reply');
  return text;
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
