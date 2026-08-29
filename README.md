# Tienda de mascotas

Tienda online con integración a CJ Dropshipping.

## Cómo funciona

- `pages/index.js` — la interfaz de la tienda (gato/perro + catálogo por categorías).
- `pages/api/products.js` — backend que consulta productos en CJ Dropshipping.
- `lib/cjClient.js` — se autentica con CJ usando la API Key (nunca visible en el navegador).
- `lib/fallbackProducts.js` — catálogo de emergencia por si CJ falla o no está configurado.

## Configuración necesaria en Vercel

Antes de que la tienda muestre productos reales de CJ, hay que añadir esta
variable de entorno en el proyecto de Vercel (Settings → Environment Variables):

| Nombre        | Valor                                   |
|---------------|------------------------------------------|
| `CJ_API_KEY`  | Tu API Key de CJ Dropshipping (la que generaste en cjdropshipping.com/my.html#/authorize/API) |

Sin esta variable, la tienda seguirá funcionando pero mostrará el catálogo
de respaldo (`lib/fallbackProducts.js`) en lugar de productos reales de CJ.

## Desarrollo local

```bash
npm install
npm run dev
```
