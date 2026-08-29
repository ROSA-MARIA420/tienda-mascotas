// Catálogo de respaldo (se usa si la API de CJ Dropshipping falla o no está
// configurada todavía). Así la tienda nunca se queda vacía o rota.
const FALLBACK = {
  gato: {
    "Alimentación": [
      { id: "fallback-1", name: "Comedero automático inteligente con temporizador", price: "24,90 €" },
      { id: "fallback-2", name: "Fuente de agua a gravedad 2 en 1", price: "16,50 €" },
      { id: "fallback-3", name: "Comedero elevado antideslizante doble", price: "13,90 €" },
    ],
    "Higiene y cuidado": [
      { id: "fallback-4", name: "Cepillo de vapor 3 en 1 eléctrico", price: "22,90 €" },
      { id: "fallback-5", name: "Guante de silicona deslanador", price: "6,90 €" },
      { id: "fallback-6", name: "Cortaúñas con protector de seguridad", price: "7,50 €" },
    ],
    "Juguetes": [
      { id: "fallback-7", name: "Juguete interactivo con láser automático", price: "15,90 €" },
      { id: "fallback-8", name: "Varita con plumas y campana", price: "4,90 €" },
      { id: "fallback-9", name: "Rascador torre con hamaca 90cm", price: "38,00 €" },
    ],
    "Accesorios": [
      { id: "fallback-10", name: "Transportín plegable con ventanas de malla", price: "23,90 €" },
      { id: "fallback-11", name: "Collar ajustable con cascabel reflectante", price: "5,90 €" },
      { id: "fallback-12", name: "Mini impresora térmica para etiquetas y fotos", price: "19,90 €" },
    ],
  },
  perro: {
    "Alimentación": [
      { id: "fallback-13", name: "Comedero automático inteligente con temporizador", price: "24,90 €" },
      { id: "fallback-14", name: "Fuente de agua a gravedad 2 en 1", price: "16,50 €" },
      { id: "fallback-15", name: "Dispensador de snacks con cámara y app", price: "44,90 €" },
    ],
    "Higiene y cuidado": [
      { id: "fallback-16", name: "Cepillo de vapor 3 en 1 eléctrico", price: "22,90 €" },
      { id: "fallback-17", name: "Guante de silicona deslanador", price: "6,90 €" },
      { id: "fallback-18", name: "Toallitas limpiadoras de patas", price: "5,20 €" },
    ],
    "Juguetes": [
      { id: "fallback-19", name: "Pelota interactiva con sensor de movimiento", price: "17,90 €" },
      { id: "fallback-20", name: "Cuerda de nudos resistente XL", price: "6,40 €" },
      { id: "fallback-21", name: "Kong rellenable irrompible", price: "12,90 €" },
    ],
    "Accesorios": [
      { id: "fallback-22", name: "Arnés ajustable acolchado talla M", price: "18,90 €" },
      { id: "fallback-23", name: "Correa retráctil automática 5m", price: "14,50 €" },
      { id: "fallback-24", name: "Collar GPS localizador para mascotas", price: "39,90 €" },
    ],
  },
};

module.exports = { FALLBACK };
