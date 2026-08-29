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

// Traduce un texto de inglés a español usando un servicio gratuito.
// Si algo falla, devuelve el texto original (para que la tienda nunca se rompa).
async function translateText(text) {
  if (!text) return text;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`;
    const response = await fetch(url);
    const data = await response.json();
    const translated = data && data.responseData && data.responseData.translatedText;
    if (!translated || translated.toUpperCase().includes("MYMEMORY WARNING")) {
      return text;
    }
    return translated;
  } catch (e) {
    return text;
  }
}

async function translateProducts(items) {
  return Promise.all(
    items.map(async (item) => ({
      ...item,
      name: await translateText(item.name),
    }))
  );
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
      const rawItems = normalizeCjProducts(data && data.content && data.content[0] && data.content[0].productList);

      if (rawItems.length > 0) {
        result[cat] = await translateProducts(rawItems);
      } else {
        result[cat] = FALLBACK[pet][cat] || [];
      }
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
