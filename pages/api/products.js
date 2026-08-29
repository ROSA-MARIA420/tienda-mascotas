const { searchProducts } = require("../../lib/cjClient");
const { FALLBACK } = require("../../lib/fallbackProducts");

// Qué palabra buscamos en CJ para cada combinación mascota + categoría.
const KEYWORD_MAP = {
  gato: {
    "Alimentación": "cat feeder",
    "Higiene y cuidado": "cat grooming brush",
    "Juguetes": "cat interactive toy",
    "Accesorios": "cat harness collar",
  },
  perro: {
    "Alimentación": "dog feeder",
    "Higiene y cuidado": "dog grooming brush",
    "Juguetes": "dog interactive toy",
    "Accesorios": "dog harness collar",
  },
};

function normalizeCjProducts(rawList) {
  return (rawList || []).map((p) => ({
    id: p.id || p.sku,
    name: p.nameEn,
    price: p.sellPrice ? `${p.sellPrice} €` : "",
    image: p.bigImage || null,
    source: "cj",
  }));
}

export default async function handler(req, res) {
  const { pet, category } = req.query;

  if (!pet || !PET_VALID(pet)) {
    res.status(400).json({ error: "Parámetro 'pet' debe ser 'gato' o 'perro'." });
    return;
  }

  // Si no piden una categoría concreta, devolvemos todas.
  const categories = category
    ? [category]
    : Object.keys(KEYWORD_MAP[pet]);

  const result = {};

  for (const cat of categories) {
    const keyword = KEYWORD_MAP[pet][cat];
    if (!keyword) continue;

    try {
      const data = await searchProducts({ keyword, size: 6 });
      const items = normalizeCjProducts(data && data.content && data.content[0] && data.content[0].productList);
      result[cat] = items.length > 0 ? items : (FALLBACK[pet][cat] || []);
    } catch (err) {
    console.error("Error CJ:", err.message); 
      // Si CJ falla (sin API key configurada aún, límite de peticiones, etc.)
      // usamos el catálogo de respaldo para que la tienda no se rompa.
      result[cat] = FALLBACK[pet][cat] || [];
    }
  }

  res.status(200).json({ pet, categories: result });
}

function PET_VALID(pet) {
  return pet === "gato" || pet === "perro";
}
