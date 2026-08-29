// Cliente para hablar con la API de CJ Dropshipping.
// Gestiona el access token (obtenerlo y guardarlo en memoria mientras sea válido).
//
// IMPORTANTE: la CJ_API_KEY se lee de una variable de entorno (nunca va escrita
// en este archivo ni se envía al navegador). Se configura en Vercel como
// variable de entorno secreta.

const CJ_BASE_URL = "https://developers.cjdropshipping.com/api2.0/v1";

// Cache en memoria (vive mientras la función serverless esté "caliente").
let cachedToken = null;
let cachedTokenExpiry = 0;

async function getAccessToken() {
  const now = Date.now();

  // Si ya tenemos un token en caché y no ha caducado, lo reutilizamos.
  if (cachedToken && now < cachedTokenExpiry) {
    return cachedToken;
  }

  const apiKey = process.env.CJ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Falta la variable de entorno CJ_API_KEY. Configúrala en Vercel (Settings > Environment Variables)."
    );
  }

  const response = await fetch(`${CJ_BASE_URL}/authentication/getAccessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ apiKey }),
  });

  const data = await response.json();

  if (!data.result || !data.data || !data.data.accessToken) {
    throw new Error(
      `No se pudo obtener el access token de CJ: ${data.message || "error desconocido"}`
    );
  }

  cachedToken = data.data.accessToken;
  // Refrescamos 1 hora antes de la fecha real de caducidad, por seguridad.
  const expiryDate = new Date(data.data.accessTokenExpiryDate).getTime();
  cachedTokenExpiry = expiryDate - 60 * 60 * 1000;

  return cachedToken;
}

async function searchProducts({ keyword, page = 1, size = 20 }) {
  const accessToken = await getAccessToken();

  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
    keyWord: keyword,
  });

  const response = await fetch(`${CJ_BASE_URL}/product/listV2?${params.toString()}`, {
    method: "GET",
    headers: { "CJ-Access-Token": accessToken },
  });

  const data = await response.json();

  if (!data.result) {
    throw new Error(`Error buscando productos en CJ: ${data.message || "error desconocido"}`);
  }

  return data.data;
}

module.exports = { getAccessToken, searchProducts };
