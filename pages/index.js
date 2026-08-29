import { useState, useMemo, useEffect } from "react";

const PET_META = {
  gato: { label: "Gatos", accent: "#B8862E", accentSoft: "#F1E3C6" },
  perro: { label: "Perros", accent: "#2F6B57", accentSoft: "#DCEBE4" },
};

function CatFace({ color }) {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
      <path d="M40 70 L60 20 L85 65 Z" fill={color} />
      <path d="M160 70 L140 20 L115 65 Z" fill={color} />
      <circle cx="100" cy="110" r="70" fill={color} />
      <circle cx="78" cy="105" r="7" fill="#FAF6F0" />
      <circle cx="122" cy="105" r="7" fill="#FAF6F0" />
      <path d="M92 128 Q100 136 108 128" stroke="#FAF6F0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M100 122 L94 116 L106 116 Z" fill="#FAF6F0" />
      <g stroke="#FAF6F0" strokeWidth="2.5" strokeLinecap="round">
        <path d="M40 118 L10 112" />
        <path d="M40 128 L10 130" />
        <path d="M160 118 L190 112" />
        <path d="M160 128 L190 130" />
      </g>
    </svg>
  );
}

function DogFace({ color }) {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
      <path d="M48 60 Q10 75 22 130 Q30 150 55 138 Q40 100 48 60 Z" fill={color} />
      <path d="M152 60 Q190 75 178 130 Q170 150 145 138 Q160 100 152 60 Z" fill={color} />
      <circle cx="100" cy="98" r="58" fill={color} />
      <ellipse cx="100" cy="138" rx="34" ry="26" fill={color} />
      <ellipse cx="100" cy="140" rx="22" ry="16" fill="#FAF6F0" />
      <circle cx="76" cy="92" r="6.5" fill="#FAF6F0" />
      <circle cx="124" cy="92" r="6.5" fill="#FAF6F0" />
      <ellipse cx="100" cy="130" rx="9" ry="7" fill="#3A2E22" />
      <path d="M100 137 Q100 148 90 150" stroke="#3A2E22" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M100 137 Q100 148 110 150" stroke="#3A2E22" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M96 150 Q100 168 104 150 Q100 158 96 150 Z" fill="#E88C8C" />
    </svg>
  );
}

export default function TiendaMascotas() {
  const [selectedPet, setSelectedPet] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [categoriesData, setCategoriesData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const petMeta = selectedPet ? PET_META[selectedPet] : null;

  useEffect(() => {
    if (!selectedPet) return;
    setLoading(true);
    setError(null);
    fetch(`/api/products?pet=${selectedPet}`)
      .then((r) => r.json())
      .then((data) => {
        setCategoriesData(data.categories);
        setLoading(false);
      })
      .catch(() => {
        setError("No se pudieron cargar los productos. Inténtalo de nuevo.");
        setLoading(false);
      });
  }, [selectedPet]);

  const categoryNames = useMemo(() => {
    if (!categoriesData) return [];
    return ["Todas", ...Object.keys(categoriesData)];
  }, [categoriesData]);

  const visibleGroups = useMemo(() => {
    if (!categoriesData) return [];
    const entries = Object.entries(categoriesData);
    if (activeCategory === "Todas") return entries;
    return entries.filter(([cat]) => cat === activeCategory);
  }, [categoriesData, activeCategory]);

  function choosePet(pet) {
    setSelectedPet(pet);
    setActiveCategory("Todas");
    setCategoriesData(null);
  }

  return (
    <div
      style={{
        fontFamily: "'Work Sans', sans-serif",
        background: "#FAF6F0",
        minHeight: "100vh",
        color: "#22271F",
        paddingBottom: "60px",
      }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&display=swap');
        .ts-title { font-family: 'Fraunces', serif; }
        .ts-card { transition: transform 0.28s ease, box-shadow 0.28s ease; cursor: pointer; }
        .ts-card:hover, .ts-card:focus-visible { transform: translateY(-6px); box-shadow: 0 18px 34px rgba(34,39,31,0.16); }
        .ts-chip { transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease; cursor: pointer; }
        .ts-product { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .ts-product:hover { transform: translateY(-3px); box-shadow: 0 10px 22px rgba(34,39,31,0.12); }
        .ts-fade { animation: tsFadeIn 0.4s ease both; }
        @keyframes tsFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <header style={{ padding: "48px 24px 16px", textAlign: "center" }}>
        <p style={{ letterSpacing: "0.18em", fontSize: "12px", textTransform: "uppercase", color: "#8A7F6B", marginBottom: "10px" }}>
          Tienda para mascotas
        </p>
        <h1 className="ts-title" style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, margin: 0, lineHeight: 1.05 }}>
          ¿Para quién compramos hoy?
        </h1>
        <p style={{ marginTop: "12px", color: "#5C5747", fontSize: "16px", maxWidth: "480px", marginInline: "auto" }}>
          Elige a tu compañero y te mostramos su catálogo, ordenado por categoría.
        </p>
      </header>

      <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap", padding: "24px 24px 8px" }}>
        {Object.entries(PET_META).map(([key, data]) => {
          const isSelected = selectedPet === key;
          return (
            <button
              key={key}
              className="ts-card"
              onClick={() => choosePet(key)}
              aria-pressed={isSelected}
              style={{
                width: "220px",
                border: isSelected ? `3px solid ${data.accent}` : "1px solid #E6DFCF",
                borderRadius: "24px",
                background: isSelected ? data.accentSoft : "#FFFFFF",
                padding: "22px 18px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "14px",
                outline: "none",
              }}
            >
              <div style={{ width: "96px", height: "96px" }}>
                {key === "gato" ? <CatFace color={data.accent} /> : <DogFace color={data.accent} />}
              </div>
              <span className="ts-title" style={{ fontSize: "22px", fontWeight: 600 }}>{data.label}</span>
            </button>
          );
        })}
      </div>

      {selectedPet && loading && (
        <p style={{ textAlign: "center", color: "#A79D87", marginTop: "40px", fontSize: "14px" }}>
          Cargando productos...
        </p>
      )}

      {error && (
        <p style={{ textAlign: "center", color: "#B23A3A", marginTop: "40px", fontSize: "14px" }}>{error}</p>
      )}

      {petMeta && categoriesData && !loading && (
        <section className="ts-fade" style={{ maxWidth: "980px", margin: "36px auto 0", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
            <h2 className="ts-title" style={{ fontSize: "26px", fontWeight: 600, margin: 0 }}>
              Catálogo para {petMeta.label.toLowerCase()}
            </h2>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {categoryNames.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <span
                    key={cat}
                    className="ts-chip"
                    onClick={() => setActiveCategory(cat)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && setActiveCategory(cat)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: 500,
                      border: `1px solid ${active ? petMeta.accent : "#E6DFCF"}`,
                      background: active ? petMeta.accent : "transparent",
                      color: active ? "#FFFFFF" : "#5C5747",
                    }}
                  >
                    {cat}
                  </span>
                );
              })}
            </div>
          </div>

          {visibleGroups.map(([catName, items]) => (
            <div key={catName} style={{ marginBottom: "28px" }}>
              <h3
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: petMeta.accent,
                  fontWeight: 600,
                  marginBottom: "12px",
                  borderBottom: `1px solid ${petMeta.accentSoft}`,
                  paddingBottom: "6px",
                }}
              >
                {catName}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "14px" }}>
                {items.map((item) => (
                  <div
                    key={item.id || item.name}
                    className="ts-product"
                    style={{ background: "#FFFFFF", border: "1px solid #EFE9DA", borderRadius: "16px", padding: "16px" }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "10px", marginBottom: "12px" }}
                      />
                    ) : (
                      <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: petMeta.accentSoft, marginBottom: "12px" }} />
                    )}
                    <p style={{ margin: 0, fontSize: "14.5px", fontWeight: 500, lineHeight: 1.35 }}>{item.name}</p>
                    <p style={{ margin: "8px 0 0", fontSize: "15px", fontWeight: 600, color: petMeta.accent }}>{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {!selectedPet && (
        <p style={{ textAlign: "center", color: "#A79D87", marginTop: "40px", fontSize: "14px" }}>
          Selecciona gato o perro para ver los productos.
        </p>
      )}
    </div>
  );
}
