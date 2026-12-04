// IA opcional con BYOK: la clave vive solo en localStorage y se envía directo a Google.
const KEY = 'lps_gemini_key';
export const getKey = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
export const setKey = (k) => { try { k ? localStorage.setItem(KEY, k.trim()) : localStorage.removeItem(KEY); } catch {} };

async function call(model, body) {
  const key = getKey();
  if (!key) throw new Error('Falta la API key. Conéctala en "IA".');
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.error?.message || `Error ${r.status}`);
  return j;
}

export async function suggestCopy({ caseName, topic, brandName }) {
  const prompt = `Eres redactor publicitario peruano. Caso: "${caseName}". Tema: "${topic}". Negocio: "${brandName || 'sin nombre'}".
Devuelve SOLO JSON: {"badge":"máx 3 palabras","title":"titular en 2-3 líneas separadas por \\n, máx 5 palabras por línea","body":"1 frase corta","points":["máx 4 puntos de máx 6 palabras"]}.
No inventes teléfonos, precios ni direcciones.`;
  const j = await call('gemini-2.5-flash', { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } });
  const txt = j.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  return JSON.parse(txt);
}

export async function generateScene({ prompt }) {
  const full = `${prompt}. Fotografía publicitaria, sin texto, sin logos ni letras, composición limpia con espacio libre en el tercio inferior.`;
  const j = await call('gemini-2.5-flash-image', { contents: [{ parts: [{ text: full }] }] });
  const part = (j.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData || p.inline_data);
  const d = part?.inlineData || part?.inline_data;
  if (!d) throw new Error('El modelo no devolvió imagen.');
  return `data:${d.mimeType || d.mime_type || 'image/png'};base64,${d.data}`;
}
