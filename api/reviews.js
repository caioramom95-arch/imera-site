// Vercel Serverless Function: GET /api/reviews
// Busca as avaliações do Google da Imera pela Places API (New) e devolve JSON enxuto.
// Variáveis de ambiente (Vercel > Settings > Environment Variables):
//   GOOGLE_PLACES_KEY  (obrigatória) chave do Google Cloud com "Places API (New)" ativada
//   GOOGLE_PLACE_ID    (opcional)    Place ID da Imera; se não houver, busca pelo nome
// A resposta fica em cache na CDN da Vercel por 6h, então avaliações novas aparecem em até ~6h
// e a API do Google é chamada só ~4x por dia.

const QUERY = 'Imera Soluções em Refrigeração, R. Saúde Azar Bittar, 45, Campinas - SP';
const CACHE = 'public, s-maxage=21600, stale-while-revalidate=86400';

async function findPlaceId(key) {
  const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id' },
    body: JSON.stringify({ textQuery: QUERY, languageCode: 'pt-BR' }),
  });
  if (!r.ok) throw new Error('searchText ' + r.status);
  const j = await r.json();
  return j.places && j.places[0] && j.places[0].id;
}

export default async function handler(req, res) {
  const key = process.env.GOOGLE_PLACES_KEY;
  if (!key) return res.status(200).json({ configured: false, reviews: [] });
  try {
    const id = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!id) throw new Error('place not found');
    const r = await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=pt-BR`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
      },
    });
    if (!r.ok) throw new Error('details ' + r.status);
    const p = await r.json();
    const reviews = (p.reviews || [])
      .map((v) => ({
        author: v.authorAttribution?.displayName || 'Cliente Google',
        authorUrl: v.authorAttribution?.uri || null,
        photo: v.authorAttribution?.photoUri || null,
        rating: v.rating || 0,
        text: (v.text?.text || v.originalText?.text || '').trim(),
        when: v.relativePublishTimeDescription || '',
        time: v.publishTime || null,
      }))
      .filter((v) => v.rating >= 4 && v.text) // só avaliações positivas e com texto
      .sort((a, b) => (b.time || '').localeCompare(a.time || '')); // mais recentes primeiro
    res.setHeader('Cache-Control', CACHE);
    return res.status(200).json({
      configured: true,
      rating: p.rating || null,
      total: p.userRatingCount || 0,
      mapsUrl: p.googleMapsUri || null,
      reviews,
    });
  } catch (e) {
    res.setHeader('Cache-Control', 'public, s-maxage=600');
    return res.status(200).json({ configured: true, error: String(e.message || e), reviews: [] });
  }
}
