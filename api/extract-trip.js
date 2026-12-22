function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'kanko2026';
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

const COLLECTION_HINTS = {
  travelPackages: 'Paquete Internacional (ej. Japón, Europa, Bali, Caribe). Incluye vuelo si aplica, highlights (4 puntos clave cortos), included, notIncluded, requirements, itinerary día por día, hasFinancing (true por defecto salvo pago único) y financingPlan.',
  nationalPackages: 'Paquete Nacional en Venezuela (ej. Los Roques, Canaima, Margarita, Mérida). country="Venezuela", highlights (4 puntos clave cortos), included, notIncluded, requirements, itinerary, hasFinancing y financingPlan.',
  cruisesList: 'Crucero Internacional. Incluye cruiseLine (naviera), ship (nombre del buque), country (ej. Alta Mar / Caribe), highlights, included, notIncluded, requirements, itinerary, hasFinancing y financingPlan.',
  fullDaysList: 'Full Day de 1 día en Venezuela. Incluye perPerson (ej. "por persona"), duration, included/includes, notIncluded, requirements, itinerary por horas o momentos del día (ej. Madrugada, Mañana, Tarde), hasFinancing=false por defecto salvo que indique cuotas.',
  heroSlides: 'Promoción destacada del carrusel principal. Incluye badge atractivo, title, subtitle/description, price, originalPrice (si hay precio anterior tachado), days/duration, country, destination, flightIncluded, included, notIncluded, requirements, itinerary, hasFinancing y financingPlan.',
};

function buildPrompt(collectionKey, rawText) {
  const hint = COLLECTION_HINTS[collectionKey] || COLLECTION_HINTS.travelPackages;
  return `Eres un asistente experto de la agencia de viajes Kanko Travel.
Analiza el material proporcionado (texto de WhatsApp, documento, PDF o imagen de flyer) y extrae toda la información de UN SOLO viaje en español, bien redactada, comercial y sin errores ortográficos.

Tipo de publicación destino: ${collectionKey} (${hint})

Devuelve ÚNICAMENTE un objeto JSON válido con esta estructura exacta (omite o deja vacío lo que no aplique, pero completa todo lo que puedas inferir con precisión del material):
{
  "title": "Nombre comercial atractivo del viaje",
  "country": "País o región principal",
  "destination": "Ciudades o lugares específicos incluidos",
  "duration": "Ej: 8 Días / 7 Noches (o 1 Día Completo)",
  "days": "Mismo valor de duración si es promoción",
  "price": "Precio numérico formateado con coma o símbolo $, ej: 1,890 o $55",
  "originalPrice": "Precio anterior tachado si es oferta (ej: $2,190), o cadena vacía",
  "badge": "Etiqueta corta en mayúsculas, ej: DESTACADO VIP o PROMOCIÓN",
  "flightIncluded": true,
  "cruiseLine": "Solo si es crucero, ej: Royal Caribbean",
  "ship": "Solo si es crucero, ej: Wonder of the Seas",
  "perPerson": "Solo si es Full Day, ej: por persona",
  "description": "Descripción atractiva de 2 a 4 líneas",
  "subtitle": "Mismo resumen corto si es promoción",
  "highlights": ["4 puntos clave cortos para la tarjeta (máx 6-8 palabras cada uno)"],
  "included": ["Lista detallada de todo lo que incluye el paquete"],
  "notIncluded": ["Lista de lo que no incluye"],
  "requirements": ["Documentos o requisitos necesarios para viajar"],
  "itinerary": [
    { "day": "Día 1", "title": "Título de la etapa", "desc": "Descripción de actividades" }
  ],
  "hasFinancing": true,
  "financingPlan": {
    "pillLabel": "Ej: Plan 30% en Cuotas",
    "badge": "FACILIDAD EXCLUSIVA KANKO TRAVEL",
    "title": "Ej: Reserva con el 30% Inicial",
    "description": "Condiciones de pago o cuotas si el material las menciona; si no, plan estándar 30% inicial",
    "steps": [
      { "title": "30% Inicial", "desc": "Bloqueo de cupos y tarifa." },
      { "title": "Abonos Flexibles", "desc": "Cuotas antes de la salida." },
      { "title": "¡A Viajar!", "desc": "Entrega de vouchers y documentos." }
    ]
  },
  "waMessage": "¡Hola Kanko Travel! Me interesa cotizar [nombre del viaje]. ¿Podrían darme fechas y disponibilidad?"
}

Reglas estrictas:
- NO inventes precios ni fechas que contradigan el texto; si no hay precio claro, usa "Consultar".
- NO incluyas el campo "image" (la imagen se sube aparte).
- Si el texto indica que es solo de contado o es un Full Day económico sin cuotas, pon "hasFinancing": false.
- Responde SOLO JSON válido sin markdown ni explicaciones.

${rawText ? `TEXTO PROPORCIONADO:\n"""\n${rawText}\n"""` : 'Analiza el archivo adjunto.'}`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-password');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' });
  }

  if (req.headers['x-admin-password'] !== getAdminPassword()) {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Clave administrativa inválida.' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.Gemini_api;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'Falta configurar GEMINI_API_KEY en las variables de entorno de Vercel.',
    });
  }

  try {
    const body = await readJsonBody(req);
    const collectionKey = body.collectionKey || 'travelPackages';
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    const file = body.file && body.file.dataBase64 && body.file.mimeType ? body.file : null;

    if (!text && !file) {
      return res.status(400).json({
        error: 'EMPTY_INPUT',
        message: 'Pega un texto o adjunta un archivo PDF/imagen para extraer el viaje.',
      });
    }

    const parts = [{ text: buildPrompt(collectionKey, text) }];
    if (file) {
      const cleanBase64 = file.dataBase64.includes(',')
        ? file.dataBase64.split(',')[1]
        : file.dataBase64;
      parts.push({
        inline_data: {
          mime_type: file.mimeType,
          data: cleanBase64,
        },
      });
    }

    const modelCandidates = process.env.GEMINI_MODEL
      ? [process.env.GEMINI_MODEL]
      : ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-3-flash-preview'];

    let geminiJson = null;
    let lastStatus = 502;
    let lastMsg = 'Los servidores de IA están saturados temporalmente. Intenta de nuevo en unos segundos.';

    for (const model of modelCandidates) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const geminiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      });

      const data = await geminiRes.json().catch(() => ({}));
      if (geminiRes.ok) {
        geminiJson = data;
        break;
      }

      lastStatus = geminiRes.status;
      lastMsg = data?.error?.message || `Error Gemini HTTP ${geminiRes.status}`;
      // Reintentar con el siguiente modelo si está saturado (503/429) o no disponible (404/400)
      if (![400, 404, 429, 500, 503].includes(geminiRes.status)) {
        break;
      }
    }

    if (!geminiJson) {
      return res.status(lastStatus >= 400 ? lastStatus : 502).json({ error: 'GEMINI_ERROR', message: lastMsg });
    }

    const rawOutput = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!rawOutput) {
      return res.status(502).json({ error: 'EMPTY_AI_RESPONSE', message: 'La IA no devolvió contenido.' });
    }

    const cleaned = rawOutput.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsedTrip = JSON.parse(cleaned);
    delete parsedTrip.image;

    return res.status(200).json({ ok: true, trip: parsedTrip });
  } catch (err) {
    console.error('Kanko extract-trip error:', err);
    return res.status(500).json({ error: 'EXTRACT_FAILED', message: err.message });
  }
}
