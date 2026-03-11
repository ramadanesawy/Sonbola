import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plant, PlantDisease } from "@/lib/types";
import { plantsData } from "@/lib/PlantsData";
import Link from "next/link";

const categories = ["الكل", "فاكهة", "خضروات", "حبوب", "أشجار"] as const;

const imageTabs: Array<["fruit", string] | ["leaf", string]> = [
  ["fruit", "🍎 الثمرة"],
  ["leaf", "🍃 الورق"],
];

const severityColor = {
  خفيف: { bg: "#d4edda", text: "#155724", dot: "#28a745" },
  متوسط: { bg: "#fff3cd", text: "#856404", dot: "#ffc107" },
  شديد: { bg: "#f8d7da", text: "#721c24", dot: "#dc3545" },
};

const typeIcon = { فطري: "🍄", فيروسي: "🦠", بكتيري: "🔬" };

export default function PlantsPanel() {
  const router = useRouter();
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("الكل");
  const [imageTab, setImageTab] = useState<"fruit" | "leaf">("fruit");
  const [diseaseFilter, setDiseaseFilter] = useState<string>("الكل");

  // helper types used later in render
  type InfoBlock = {
    icon: string;
    title: string;
    accent: string;
  } & (
    | { isList: true; content: string[] }
    | { isList: false; content: string }
  );

  const filtered = plantsData.filter((p: Plant) => {
    const matchCat = category === "الكل" || p.category === category;
    const q = search.trim();
    const matchSearch =
      !q ||
      p.name.includes(q) ||
      p.nameEn.toLowerCase().includes(q.toLowerCase()) ||
      p.diseases.some((d: PlantDisease) => d.name.includes(q));
    return matchCat && matchSearch;
  });

  const selectPlant = (plant: Plant) => {
    setSelectedPlant(plant);
    setSelectedDisease(0);
    setImageTab("fruit");
    setDiseaseFilter("الكل");
  };

  const filteredDiseases: PlantDisease[] =
    selectedPlant?.diseases.filter((d: PlantDisease) => {
      if (diseaseFilter === "الكل") return true;
      if (diseaseFilter === "أوراق") return d.affectsLeaf;
      if (diseaseFilter === "ثمار") return d.affectsFruit;
      return true;
    }) || [];

  useEffect(() => {
    if (filtered.length > 0 && !selectedPlant) setSelectedPlant(filtered[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Noto Naskh Arabic', 'Cairo', serif",
        direction: "rtl",
        display: "flex",
        height: "100vh",
        background: "#0e1f10",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Cairo:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(74,180,90,0.3); border-radius: 2px; }
        .plant-item:hover { background: rgba(74,180,90,0.1) !important; }
        .plant-item.active { background: rgba(74,180,90,0.18) !important; border-right: 3px solid #4ab45a !important; }
        .cat-pill:hover { background: rgba(74,180,90,0.15) !important; }
        .cat-pill.active { background: #2d6a35 !important; color: #a8f0b0 !important; }
        .dis-chip { cursor: pointer; transition: all 0.15s; }
        .dis-chip:hover { transform: translateY(-1px); }
        .dis-chip.active { outline: 2px solid #4ab45a; }
        .img-tab { cursor: pointer; transition: all 0.15s; }
        .img-tab:hover { background: rgba(255,255,255,0.15) !important; }
        .img-tab.active { background: #2d6a35 !important; color: #a8f0b0 !important; }
        .toggle-btn:hover { background: rgba(74,180,90,0.2) !important; }
        .df-filter { cursor: pointer; transition: all 0.15s; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-family: 'Cairo', serif; font-weight: 600; color: #6baa73; border: 1px solid rgba(74,180,90,0.2); }
        .df-filter.active { background: rgba(74,180,90,0.2); color: #a8f0b0; border-color: rgba(74,180,90,0.4); }
        .df-filter:hover { border-color: rgba(74,180,90,0.4); }
        input::placeholder { color: #4a6b4e; }
        .badge-leaf { background: rgba(52,168,83,0.15); color: #52a853; border: 1px solid rgba(52,168,83,0.3); }
        .badge-fruit { background: rgba(255,111,0,0.12); color: #ff8c3a; border: 1px solid rgba(255,111,0,0.25); }
      `}</style>

      {/* ─── SIDEBAR ─── */}
      <div
        style={{
          width: sidebarOpen ? 280 : 0,
          minWidth: sidebarOpen ? 280 : 0,
          background: "#0a160b",
          borderLeft: "1px solid rgba(74,180,90,0.12)",
          display: "flex",
          flexDirection: "column",
          transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 16px 12px",
            borderBottom: "1px solid rgba(74,180,90,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 22 }}>🌾</span>
            <span
              style={{
                fontFamily: "'Cairo', serif",
                fontWeight: 800,
                fontSize: 18,
                color: "#c8f0cc",
              }}
            >
              سنبلة
            </span>
          </div>

          {/* Search */}
          <div style={{ position: "relative", marginBottom: 12 }}>
            <span
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 13,
                opacity: 0.5,
              }}
            >
              🔍
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن نبات..."
              style={{
                width: "100%",
                padding: "8px 32px 8px 10px",
                background: "rgba(74,180,90,0.08)",
                border: "1px solid rgba(74,180,90,0.15)",
                borderRadius: 10,
                color: "#c8f0cc",
                fontSize: 13,
                fontFamily: "'Cairo', serif",
                outline: "none",
              }}
            />
          </div>

          {/* Category pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {categories.map((c) => (
              <button
                key={c}
                className={`cat-pill ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
                style={{
                  padding: "3px 10px",
                  borderRadius: 20,
                  border: "1px solid rgba(74,180,90,0.2)",
                  background: "transparent",
                  color: "#6baa73",
                  fontSize: 11,
                  fontFamily: "'Cairo', serif",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Plant list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          <div
            style={{
              padding: "8px 16px 4px",
              fontSize: 10,
              color: "#3d6b42",
              fontFamily: "'Cairo', serif",
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            النباتات ({filtered.length})
          </div>
          {filtered.map((plant: Plant) => (
            <div
              key={plant.id}
              className={`plant-item ${selectedPlant?.id === plant.id ? "active" : ""}`}
              onClick={() => selectPlant(plant)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                cursor: "pointer",
                borderRight: "3px solid transparent",
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 20 }}>{plant.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: "'Cairo', serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#c8f0cc",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {plant.name}
                </div>
                <div style={{ fontSize: 11, color: "#4a7a50" }}>
                  {plant.category} · {plant.diseases.length} أمراض
                </div>
              </div>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: plant.diseases.some(
                    (d: PlantDisease) => d.severity === "شديد",
                  )
                    ? "#dc3545"
                    : "#ffc107",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "40px 16px",
                color: "#3d6b42",
                fontSize: 13,
                fontFamily: "'Cairo', serif",
              }}
            >
              🔍 لا توجد نتائج
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid rgba(74,180,90,0.1)",
          }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            {[
              ["⚙️", "الإعدادات"],
              ["ℹ️", "حول"],
            ].map(([icon, label]) => (
              <button
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  background: "none",
                  border: "none",
                  color: "#4a7a50",
                  fontFamily: "'Cairo', serif",
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── MAIN CONTENT ─── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 24px",
            background: "rgba(10,22,11,0.8)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid rgba(74,180,90,0.1)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => router.push("/chat")}
              style={{
                background: "rgba(74,180,90,0.1)",
                border: "1px solid rgba(74,180,90,0.2)",
                borderRadius: 8,
                width: 34,
                height: 34,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                transition: "all 0.15s",
                color: "#6baa73",
              }}
              title="رجوع للشات"
            >
              ←
            </button>
            <button
              className="toggle-btn"
              onClick={() => setSidebarOpen((v) => !v)}
              style={{
                background: "rgba(74,180,90,0.1)",
                border: "1px solid rgba(74,180,90,0.2)",
                borderRadius: 8,
                width: 34,
                height: 34,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                transition: "all 0.15s",
              }}
            >
              {sidebarOpen ? "◀" : "▶"}
            </button>
            {selectedPlant && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{selectedPlant.emoji}</span>
                <span
                  style={{
                    fontFamily: "'Cairo', serif",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#c8f0cc",
                  }}
                >
                  {selectedPlant.name}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: "#4a7a50",
                    fontStyle: "italic",
                  }}
                >
                  {selectedPlant.nameEn}
                </span>
              </div>
            )}
          </div>
          {selectedPlant && (
            <div style={{ display: "flex", gap: 6 }}>
              <span
                style={{
                  background: "rgba(74,180,90,0.15)",
                  color: "#6baa73",
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontSize: 11,
                  fontFamily: "'Cairo', serif",
                  fontWeight: 700,
                }}
              >
                {selectedPlant.category}
              </span>
              <span
                style={{
                  background: "rgba(255,255,255,0.05)",
                  color: "#4a7a50",
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontSize: 11,
                  fontFamily: "'Cairo', serif",
                }}
              >
                📅 {selectedPlant.season}
              </span>
            </div>
          )}
        </div>

        {/* Content area */}
        {selectedPlant ? (
          <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
            {/* Top section: images + info */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "340px 1fr",
                gap: 20,
                marginBottom: 24,
              }}
            >
              {/* Images card */}
              <div
                style={{
                  background: "rgba(10,22,11,0.7)",
                  borderRadius: 16,
                  border: "1px solid rgba(74,180,90,0.15)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    borderBottom: "1px solid rgba(74,180,90,0.1)",
                  }}
                >
                  {imageTabs.map(([tab, label]) => (
                    <button
                      key={tab}
                      className={`img-tab ${imageTab === tab ? "active" : ""}`}
                      onClick={() => setImageTab(tab)}
                      style={{
                        flex: 1,
                        padding: "10px",
                        border: "none",
                        background: "transparent",
                        color: "#6baa73",
                        fontFamily: "'Cairo', serif",
                        fontWeight: 700,
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ position: "relative", height: 220 }}>
                  <img
                    src={
                      imageTab === "fruit"
                        ? selectedPlant.image
                        : selectedPlant.leafImage
                    }
                    alt={selectedPlant.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                    onError={(
                      e: React.SyntheticEvent<HTMLImageElement, Event>,
                    ) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 10,
                      right: 10,
                      background: "rgba(0,0,0,0.6)",
                      backdropFilter: "blur(4px)",
                      padding: "4px 10px",
                      borderRadius: 20,
                      fontSize: 11,
                      color: "#a8f0b0",
                      fontFamily: "'Cairo', serif",
                      fontWeight: 600,
                    }}
                  >
                    {imageTab === "fruit" ? "ثمرة" : "ورقة"}{" "}
                    {selectedPlant.name}
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div
                style={{
                  background: "rgba(10,22,11,0.7)",
                  borderRadius: 16,
                  border: "1px solid rgba(74,180,90,0.15)",
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <p
                  style={{
                    fontSize: 14,
                    color: "#8ab88e",
                    lineHeight: 1.8,
                    fontFamily: "'Noto Naskh Arabic', serif",
                  }}
                >
                  {selectedPlant.description}
                </p>
                <div style={{ display: "flex", gap: 20 }}>
                  {[
                    ["📍", "المنطقة", selectedPlant.region],
                    ["📅", "الموسم", selectedPlant.season],
                  ].map(([icon, label, val]) => (
                    <div key={label}>
                      <div
                        style={{
                          fontSize: 10,
                          color: "#3d6b42",
                          fontFamily: "'Cairo', serif",
                          fontWeight: 700,
                          marginBottom: 3,
                        }}
                      >
                        {icon} {label}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#a8d4ac",
                          fontFamily: "'Cairo', serif",
                          fontWeight: 600,
                        }}
                      >
                        {val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Disease summary chips */}
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "#3d6b42",
                      fontFamily: "'Cairo', serif",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    الأمراض الموثقة ({selectedPlant.diseases.length})
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {selectedPlant.diseases.map((d, i) => {
                      const sc =
                        severityColor[d.severity as keyof typeof severityColor];
                      return (
                        <div
                          key={i}
                          className="dis-chip"
                          onClick={() => setSelectedDisease(i)}
                          style={{
                            background: sc.bg + "22",
                            border: `1px solid ${sc.dot}44`,
                            borderRadius: 20,
                            padding: "4px 10px",
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: sc.dot,
                              display: "block",
                            }}
                          />
                          <span
                            style={{
                              fontSize: 12,
                              color: sc.text,
                              fontFamily: "'Cairo', serif",
                              fontWeight: 700,
                            }}
                          >
                            {d.name}
                          </span>
                          <span style={{ fontSize: 10, color: sc.text + "99" }}>
                            {typeIcon[d.type as keyof typeof typeIcon]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Diseases section */}
            <div
              style={{
                background: "rgba(10,22,11,0.7)",
                borderRadius: 16,
                border: "1px solid rgba(74,180,90,0.15)",
              }}
            >
              {/* Disease section header */}
              <div
                style={{
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(74,180,90,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cairo', serif",
                    fontWeight: 800,
                    fontSize: 15,
                    color: "#c8f0cc",
                  }}
                >
                  🦠 الأمراض والعلاج
                </span>
                <div style={{ display: "flex", gap: 5 }}>
                  {["الكل", "أوراق", "ثمار"].map((f) => (
                    <button
                      key={f}
                      className={`df-filter ${diseaseFilter === f ? "active" : ""}`}
                      onClick={() => setDiseaseFilter(f)}
                    >
                      {f === "أوراق" ? "🍃 " : f === "ثمار" ? "🍎 " : ""}
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disease tabs */}
              <div
                style={{
                  display: "flex",
                  borderBottom: "1px solid rgba(74,180,90,0.08)",
                  overflowX: "auto",
                }}
              >
                {filteredDiseases.map((d, i) => {
                  const sc =
                    severityColor[d.severity as keyof typeof severityColor];
                  const realIdx = selectedPlant.diseases.indexOf(d);
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedDisease(realIdx)}
                      style={{
                        padding: "12px 16px",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        borderBottom:
                          selectedDisease === realIdx
                            ? `2px solid #4ab45a`
                            : "2px solid transparent",
                        color:
                          selectedDisease === realIdx ? "#a8f0b0" : "#4a7a50",
                        fontFamily: "'Cairo', serif",
                        fontWeight: 700,
                        fontSize: 13,
                        transition: "all 0.15s",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: sc.dot,
                          display: "block",
                        }}
                      />
                      {d.name}
                    </button>
                  );
                })}
                {filteredDiseases.length === 0 && (
                  <div
                    style={{
                      padding: "14px 20px",
                      color: "#3d6b42",
                      fontSize: 13,
                      fontFamily: "'Cairo', serif",
                    }}
                  >
                    لا توجد أمراض لهذا الفلتر
                  </div>
                )}
              </div>

              {/* Active disease detail */}
              {selectedPlant.diseases[selectedDisease] &&
                (() => {
                  const d = selectedPlant.diseases[selectedDisease];
                  const sc =
                    severityColor[d.severity as keyof typeof severityColor];
                  return (
                    <div style={{ padding: 20 }}>
                      {/* Disease meta */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 20,
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 14,
                            color: "#a8d4ac",
                            fontFamily: "'Cairo', serif",
                          }}
                        >
                          {typeIcon[d.type as keyof typeof typeIcon]} {d.type}
                        </span>
                        <span
                          style={{
                            background: sc.bg + "33",
                            color: sc.text,
                            border: `1px solid ${sc.dot}55`,
                            padding: "2px 10px",
                            borderRadius: 20,
                            fontSize: 12,
                            fontFamily: "'Cairo', serif",
                            fontWeight: 700,
                          }}
                        >
                          ● {d.severity} الشدة
                        </span>
                        {d.affectsLeaf && (
                          <span
                            className="badge-leaf"
                            style={{
                              padding: "2px 10px",
                              borderRadius: 20,
                              fontSize: 11,
                              fontFamily: "'Cairo', serif",
                              fontWeight: 700,
                            }}
                          >
                            🍃 يصيب الأوراق
                          </span>
                        )}
                        {d.affectsFruit && (
                          <span
                            className="badge-fruit"
                            style={{
                              padding: "2px 10px",
                              borderRadius: 20,
                              fontSize: 11,
                              fontFamily: "'Cairo', serif",
                              fontWeight: 700,
                            }}
                          >
                            🍎 يصيب الثمار
                          </span>
                        )}
                      </div>

                      {/* 4 info blocks */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 14,
                        }}
                      >
                        {(() => {
                          const infoBlocks: InfoBlock[] = [
                            {
                              icon: "🔍",
                              title: "الأعراض",
                              content: d.symptoms,
                              isList: true,
                              accent: "#4a7a50",
                            },
                            {
                              icon: "⚗️",
                              title: "الأسباب",
                              content: d.causes,
                              isList: false,
                              accent: "#7a6a20",
                            },
                            {
                              icon: "💊",
                              title: "العلاج",
                              content: d.treatment,
                              isList: false,
                              accent: "#2d6a35",
                            },
                            {
                              icon: "🛡️",
                              title: "الوقاية",
                              content: d.prevention,
                              isList: false,
                              accent: "#1a4a6a",
                            },
                          ];
                          return infoBlocks.map((block) => (
                            <div
                              key={block.title}
                              style={{
                                background: "rgba(255,255,255,0.03)",
                                borderRadius: 12,
                                padding: "16px",
                                border: `1px solid rgba(255,255,255,0.05)`,
                                borderTop: `3px solid ${block.accent}55`,
                              }}
                            >
                              <div
                                style={{
                                  fontFamily: "'Cairo', serif",
                                  fontWeight: 800,
                                  fontSize: 13,
                                  color: "#c8f0cc",
                                  marginBottom: 10,
                                }}
                              >
                                {block.icon} {block.title}
                              </div>
                              {block.isList ? (
                                <ul style={{ paddingRight: 16 }}>
                                  {(block.content as string[]).map((s, i) => (
                                    <li
                                      key={i}
                                      style={{
                                        fontSize: 13,
                                        color: "#8ab88e",
                                        lineHeight: 1.8,
                                        fontFamily:
                                          "'Noto Naskh Arabic', serif",
                                      }}
                                    >
                                      {s}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p
                                  style={{
                                    fontSize: 13,
                                    color: "#8ab88e",
                                    lineHeight: 1.8,
                                    fontFamily: "'Noto Naskh Arabic', serif",
                                  }}
                                >
                                  {block.content as string}
                                </p>
                              )}
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  );
                })()}
            </div>
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 56 }}>🌿</span>
            <p
              style={{
                fontFamily: "'Cairo', serif",
                color: "#3d6b42",
                fontSize: 16,
              }}
            >
              اختر نباتاً من القائمة
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
