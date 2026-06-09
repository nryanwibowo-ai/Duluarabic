import { useState, useEffect, useRef } from "react";

const ALL_WORDS = [
  // Keluarga
  { ar: "أَبٌ", id: "Ayah", cat: "Keluarga", emoji: "👨" },
  { ar: "أُمٌّ", id: "Ibu", cat: "Keluarga", emoji: "👩" },
  { ar: "اِبْنٌ", id: "Anak (Lk)", cat: "Keluarga", emoji: "👦" },
  { ar: "بِنْتٌ", id: "Anak (Pr)", cat: "Keluarga", emoji: "👧" },
  { ar: "أَخٌ", id: "Saudara (Lk)", cat: "Keluarga", emoji: "🧑" },
  { ar: "أُخْتٌ", id: "Saudari (Pr)", cat: "Keluarga", emoji: "👱‍♀️" },
  { ar: "زَوْجٌ", id: "Suami", cat: "Keluarga", emoji: "🤵" },
  { ar: "زَوْجَةٌ", id: "Istri", cat: "Keluarga", emoji: "👰" },
  { ar: "جَدٌّ", id: "Kakek", cat: "Keluarga", emoji: "👴" },
  { ar: "حَفِيدٌ", id: "Cucu", cat: "Keluarga", emoji: "👶" },
  { ar: "عَمٌّ", id: "Paman (jalur ayah)", cat: "Keluarga", emoji: "👨‍🦳" },
  { ar: "خَالٌ", id: "Paman (jalur ibu)", cat: "Keluarga", emoji: "👨‍🦱" },

  // Warna
  { ar: "أَبْيَضُ", id: "Putih", cat: "Warna", emoji: "⬜" },
  { ar: "أَحْمَرُ", id: "Merah", cat: "Warna", emoji: "🔴" },
  { ar: "أَخْضَرُ", id: "Hijau", cat: "Warna", emoji: "🟢" },
  { ar: "أَزْرَقُ", id: "Biru", cat: "Warna", emoji: "🔵" },
  { ar: "أَسْوَدُ", id: "Hitam", cat: "Warna", emoji: "⬛" },
  { ar: "أَصْفَرُ", id: "Kuning", cat: "Warna", emoji: "🟡" },
  { ar: "أَحْمَرُ", id: "Merah", cat: "Warna", emoji: "🔴" },

  // Sekolah
  { ar: "أُسْتَاذٌ", id: "Guru", cat: "Sekolah", emoji: "👨‍🏫" },
  { ar: "طَالِبٌ", id: "Pelajar (Lk)", cat: "Sekolah", emoji: "🎒" },
  { ar: "مَدْرَسَةٌ", id: "Sekolah", cat: "Sekolah", emoji: "🏫" },
  { ar: "جَامِعَةٌ", id: "Universitas", cat: "Sekolah", emoji: "🎓" },
  { ar: "كِتَابٌ", id: "Buku", cat: "Sekolah", emoji: "📚" },
  { ar: "قَلَمٌ", id: "Pena", cat: "Sekolah", emoji: "✏️" },
  { ar: "دَفْتَرٌ", id: "Buku Tulis", cat: "Sekolah", emoji: "📓" },
  { ar: "فَصْلٌ", id: "Kelas", cat: "Sekolah", emoji: "🏛️" },
  { ar: "كُرْسِيٌّ", id: "Kursi", cat: "Sekolah", emoji: "🪑" },
  { ar: "مَكْتَبٌ", id: "Meja", cat: "Sekolah", emoji: "🪵" },
  { ar: "سَبُّورَةٌ", id: "Papan Tulis", cat: "Sekolah", emoji: "🖊️" },
  { ar: "مِسْطَرَةٌ", id: "Penggaris", cat: "Sekolah", emoji: "📏" },
  { ar: "اِخْتِبَارٌ", id: "Ujian", cat: "Sekolah", emoji: "📝" },
  { ar: "مَكْتَبَةٌ", id: "Perpustakaan", cat: "Sekolah", emoji: "📖" },

  // Rumah
  { ar: "بَيْتٌ", id: "Rumah", cat: "Rumah", emoji: "🏠" },
  { ar: "بَابٌ", id: "Pintu", cat: "Rumah", emoji: "🚪" },
  { ar: "نَافِذَةٌ", id: "Jendela", cat: "Rumah", emoji: "🪟" },
  { ar: "غُرْفَةٌ", id: "Kamar", cat: "Rumah", emoji: "🛏️" },
  { ar: "حَمَّامٌ", id: "Kamar Mandi", cat: "Rumah", emoji: "🚿" },
  { ar: "مَطْبَخٌ", id: "Dapur", cat: "Rumah", emoji: "🍳" },
  { ar: "سَرِيرٌ", id: "Ranjang", cat: "Rumah", emoji: "🛏️" },
  { ar: "ثَلَّاجَةٌ", id: "Kulkas", cat: "Rumah", emoji: "❄️" },
  { ar: "مِرْوَحَةٌ", id: "Kipas Angin", cat: "Rumah", emoji: "💨" },
  { ar: "مِفْتَاحٌ", id: "Kunci", cat: "Rumah", emoji: "🔑" },
  { ar: "مِلْعَقَةٌ", id: "Sendok", cat: "Rumah", emoji: "🥄" },
  { ar: "سَاعَةٌ", id: "Jam", cat: "Rumah", emoji: "🕐" },

  // Hewan
  { ar: "جَمَلٌ", id: "Unta", cat: "Hewan", emoji: "🐪" },
  { ar: "حِصَانٌ", id: "Kuda", cat: "Hewan", emoji: "🐴" },
  { ar: "بَقَرَةٌ", id: "Sapi", cat: "Hewan", emoji: "🐄" },
  { ar: "دَجَاجَةٌ", id: "Ayam Betina", cat: "Hewan", emoji: "🐔" },
  { ar: "دِيكٌ", id: "Ayam Jantan", cat: "Hewan", emoji: "🐓" },
  { ar: "بَطَّةٌ", id: "Bebek", cat: "Hewan", emoji: "🦆" },
  { ar: "حِمَارٌ", id: "Keledai", cat: "Hewan", emoji: "🫏" },
  { ar: "طَائِرٌ", id: "Burung", cat: "Hewan", emoji: "🐦" },
  { ar: "كَلْبٌ", id: "Anjing", cat: "Hewan", emoji: "🐶" },
  { ar: "عُصْفُورٌ", id: "Burung Pipit", cat: "Hewan", emoji: "🐤" },

  // Makanan
  { ar: "مَاءٌ", id: "Air", cat: "Makanan", emoji: "💧" },
  { ar: "لَبَنٌ", id: "Susu", cat: "Makanan", emoji: "🥛" },
  { ar: "لَحْمٌ", id: "Daging", cat: "Makanan", emoji: "🥩" },
  { ar: "بَيْضَةٌ", id: "Telur", cat: "Makanan", emoji: "🥚" },
  { ar: "تُفَّاحٌ", id: "Apel", cat: "Makanan", emoji: "🍎" },
  { ar: "سُكَّرٌ", id: "Gula", cat: "Makanan", emoji: "🍬" },
  { ar: "قَهْوَةٌ", id: "Kopi", cat: "Makanan", emoji: "☕" },
  { ar: "شَايٌ", id: "Teh", cat: "Makanan", emoji: "🍵" },
  { ar: "فَاكِهَةٌ", id: "Buah", cat: "Makanan", emoji: "🍇" },

  // Sifat
  { ar: "جَدِيدٌ", id: "Baru", cat: "Sifat", emoji: "✨" },
  { ar: "قَدِيمٌ", id: "Lama", cat: "Sifat", emoji: "🏺" },
  { ar: "كَبِيرٌ", id: "Besar", cat: "Sifat", emoji: "🔼" },
  { ar: "صَغِيرٌ", id: "Kecil", cat: "Sifat", emoji: "🔽" },
  { ar: "طَوِيلٌ", id: "Panjang / Tinggi", cat: "Sifat", emoji: "📏" },
  { ar: "قَصِيرٌ", id: "Pendek", cat: "Sifat", emoji: "📐" },
  { ar: "جَمِيلٌ", id: "Bagus / Indah", cat: "Sifat", emoji: "😍" },
  { ar: "سَهْلٌ", id: "Mudah", cat: "Sifat", emoji: "😊" },
  { ar: "صَعْبٌ", id: "Sulit", cat: "Sifat", emoji: "😤" },
  { ar: "سَرِيعٌ", id: "Cepat", cat: "Sifat", emoji: "⚡" },
  { ar: "قَرِيبٌ", id: "Dekat", cat: "Sifat", emoji: "📍" },
  { ar: "بَعِيدٌ", id: "Jauh", cat: "Sifat", emoji: "🗺️" },
  { ar: "نَظِيفٌ", id: "Bersih", cat: "Sifat", emoji: "🧹" },
  { ar: "كَثِيرٌ", id: "Banyak", cat: "Sifat", emoji: "🔢" },
  { ar: "قَلِيلٌ", id: "Sedikit", cat: "Sifat", emoji: "🔣" },
  { ar: "حُلْوٌ", id: "Manis", cat: "Sifat", emoji: "🍯" },
  { ar: "لَذِيذٌ", id: "Lezat", cat: "Sifat", emoji: "😋" },

  // Alam
  { ar: "شَمْسٌ", id: "Matahari", cat: "Alam", emoji: "☀️" },
  { ar: "قَمَرٌ", id: "Bulan", cat: "Alam", emoji: "🌙" },
  { ar: "نَجْمٌ", id: "Bintang", cat: "Alam", emoji: "⭐" },
  { ar: "سَمَاءٌ", id: "Langit", cat: "Alam", emoji: "🌤️" },
  { ar: "بَحْرٌ", id: "Laut", cat: "Alam", emoji: "🌊" },
  { ar: "شَجَرَةٌ", id: "Pohon", cat: "Alam", emoji: "🌳" },
  { ar: "حَدِيقَةٌ", id: "Taman", cat: "Alam", emoji: "🌺" },

  // Kata Kerja
  { ar: "ذَهَبَ", id: "Pergi", cat: "Kata Kerja", emoji: "🚶" },
  { ar: "خَرَجَ", id: "Keluar", cat: "Kata Kerja", emoji: "🚪" },
  { ar: "رَجَعَ", id: "Pulang", cat: "Kata Kerja", emoji: "🏠" },
  { ar: "جَلَسَ", id: "Duduk", cat: "Kata Kerja", emoji: "🪑" },
  { ar: "قَالَ", id: "Berkata", cat: "Kata Kerja", emoji: "💬" },

  // Ungkapan
  { ar: "نَعَمْ", id: "Iya", cat: "Ungkapan", emoji: "✅" },
  { ar: "لَا", id: "Tidak", cat: "Ungkapan", emoji: "❌" },
  { ar: "شُكْرًا", id: "Terima kasih", cat: "Ungkapan", emoji: "🙏" },
  { ar: "مَرْحَبًا", id: "Halo / Selamat Datang", cat: "Ungkapan", emoji: "👋" },
  { ar: "أَهْلًا وَسَهْلًا", id: "Selamat Datang", cat: "Ungkapan", emoji: "🎉" },
  { ar: "كَيْفَ حَالُكَ؟", id: "Bagaimana kabarmu?", cat: "Ungkapan", emoji: "❓" },
  { ar: "بِخَيْرٍ", id: "Dalam keadaan baik", cat: "Ungkapan", emoji: "😊" },
  { ar: "جِدًّا", id: "Sangat", cat: "Ungkapan", emoji: "💯" },
  { ar: "أَيْضًا", id: "Juga", cat: "Ungkapan", emoji: "➕" },
];

const CATS = ["Semua", ...new Set(ALL_WORDS.map(w => w.cat))];

const CAT_THEMES = {
  "Semua":       { from: "#1a1a2e", to: "#16213e", accent: "#e94560", text: "#fff" },
  "Keluarga":    { from: "#2d1b33", to: "#1a0a1f", accent: "#e91e8c", text: "#fff" },
  "Warna":       { from: "#1a2344", to: "#0d1117", accent: "#7c3aed", text: "#fff" },
  "Sekolah":     { from: "#0a1628", to: "#0d1f3c", accent: "#3b82f6", text: "#fff" },
  "Rumah":       { from: "#1a1500", to: "#0d0a00", accent: "#f59e0b", text: "#fff" },
  "Hewan":       { from: "#0a1f0a", to: "#061206", accent: "#22c55e", text: "#fff" },
  "Makanan":     { from: "#2a0e0e", to: "#1a0505", accent: "#ef4444", text: "#fff" },
  "Sifat":       { from: "#1a0d2e", to: "#0d0618", accent: "#a855f7", text: "#fff" },
  "Alam":        { from: "#00171f", to: "#001014", accent: "#06b6d4", text: "#fff" },
  "Kata Kerja":  { from: "#1a1000", to: "#0d0800", accent: "#fb923c", text: "#fff" },
  "Ungkapan":    { from: "#001a14", to: "#00100c", accent: "#10b981", text: "#fff" },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcard() {
  const [cat, setCat] = useState("Semua");
  const [deck, setDeck] = useState(() => shuffle(ALL_WORDS));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dir, setDir] = useState("ar"); // "ar" = show arabic first, "id" = show indonesian first
  const [known, setKnown] = useState(new Set());
  const [unknown, setUnknown] = useState(new Set());
  const [filterMode, setFilterMode] = useState("all"); // all | unknown
  const [animDir, setAnimDir] = useState(null); // "left" | "right"
  const [visible, setVisible] = useState(true);
  const cardRef = useRef();

  const theme = CAT_THEMES[cat] || CAT_THEMES["Semua"];

  useEffect(() => {
    let base = cat === "Semua" ? ALL_WORDS : ALL_WORDS.filter(w => w.cat === cat);
    if (filterMode === "unknown") base = base.filter(w => !known.has(w.ar));
    setDeck(shuffle(base));
    setIdx(0);
    setFlipped(false);
  }, [cat, filterMode, known]);

  const card = deck[idx];
  const total = deck.length;
  const knownCount = deck.filter(w => known.has(w.ar)).length;

  function goNext(markAs) {
    if (!card) return;
    if (markAs === "known") setKnown(s => new Set([...s, card.ar]));
    if (markAs === "unknown") setUnknown(s => new Set([...s, card.ar]));

    const nextIdx = (idx + 1) % total;
    const slideDir = markAs === "known" ? "right" : markAs === "unknown" ? "left" : "right";
    setAnimDir(slideDir);
    setVisible(false);
    setTimeout(() => {
      setIdx(nextIdx);
      setFlipped(false);
      setAnimDir(null);
      setVisible(true);
    }, 280);
  }

  function goPrev() {
    setAnimDir("left");
    setVisible(false);
    setTimeout(() => {
      setIdx(i => (i - 1 + total) % total);
      setFlipped(false);
      setAnimDir(null);
      setVisible(true);
    }, 280);
  }

  const front = dir === "ar" ? card?.ar : card?.id;
  const back = dir === "ar" ? card?.id : card?.ar;
  const isFrontArabic = dir === "ar";
  const isBackArabic = dir === "id";

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped(f => !f); }
      if (e.key === "ArrowRight") goNext("known");
      if (e.key === "ArrowLeft") goNext("unknown");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, deck, card]);

  const progress = total > 0 ? (knownCount / total) * 100 : 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, ${theme.from} 0%, ${theme.to} 100%)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "'Georgia', serif",
      transition: "background 0.6s ease",
      padding: "0 16px 40px",
      userSelect: "none",
    }}>
      <style>{`
        @keyframes slideOutLeft {
          to { opacity: 0; transform: translateX(-60px) rotateY(15deg); }
        }
        @keyframes slideOutRight {
          to { opacity: 0; transform: translateX(60px) rotateY(-15deg); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes flipIn {
          from { transform: rotateY(90deg); opacity: 0; }
          to { transform: rotateY(0deg); opacity: 1; }
        }
        .cat-pill:hover { opacity: 0.85; transform: translateY(-1px); }
        .action-btn:hover { filter: brightness(1.15); transform: scale(1.04); }
        .nav-btn:hover { background: rgba(255,255,255,0.18) !important; }
      `}</style>

      {/* Header */}
      <div style={{ width: "100%", maxWidth: 560, paddingTop: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: theme.accent, fontFamily: "monospace", textTransform: "uppercase" }}>
              FLASHCARD
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>
              كاموس جيليد ١
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>Hafal</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: theme.accent }}>
              {knownCount}<span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/{total}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 99, marginBottom: 20 }}>
          <div style={{
            height: 3, borderRadius: 99,
            width: `${progress}%`,
            background: theme.accent,
            transition: "width 0.4s ease, background 0.6s ease",
            boxShadow: `0 0 10px ${theme.accent}88`,
          }} />
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          {CATS.map(c => (
            <button key={c} className="cat-pill" onClick={() => setCat(c)} style={{
              padding: "5px 12px", borderRadius: 99,
              border: cat === c ? `1.5px solid ${theme.accent}` : "1.5px solid rgba(255,255,255,0.1)",
              background: cat === c ? `${theme.accent}22` : "rgba(255,255,255,0.05)",
              color: cat === c ? theme.accent : "rgba(255,255,255,0.5)",
              fontSize: 11, fontWeight: 700, cursor: "pointer",
              transition: "all 0.2s", fontFamily: "monospace", letterSpacing: 0.5,
            }}>{c}</button>
          ))}
        </div>

        {/* Controls row */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "center" }}>
          <button onClick={() => setDir(d => d === "ar" ? "id" : "ar")} style={{
            padding: "6px 14px", borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)",
            fontSize: 11, cursor: "pointer", fontFamily: "monospace",
            display: "flex", gap: 6, alignItems: "center",
          }}>
            {dir === "ar" ? "🔤 AR → ID" : "🔤 ID → AR"}
          </button>
          <button onClick={() => setFilterMode(m => m === "all" ? "unknown" : "all")} style={{
            padding: "6px 14px", borderRadius: 8,
            border: `1px solid ${filterMode === "unknown" ? theme.accent : "rgba(255,255,255,0.12)"}`,
            background: filterMode === "unknown" ? `${theme.accent}22` : "rgba(255,255,255,0.06)",
            color: filterMode === "unknown" ? theme.accent : "rgba(255,255,255,0.7)",
            fontSize: 11, cursor: "pointer", fontFamily: "monospace",
          }}>
            {filterMode === "unknown" ? "🔁 Belum hafal saja" : "📦 Semua kartu"}
          </button>
          <button onClick={() => { setKnown(new Set()); setUnknown(new Set()); }} style={{
            padding: "6px 14px", borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)",
            fontSize: 11, cursor: "pointer", fontFamily: "monospace", marginLeft: "auto",
          }}>↺ Reset</button>
        </div>
      </div>

      {/* CARD */}
      {card ? (
        <div style={{ width: "100%", maxWidth: 560 }}>
          <div
            ref={cardRef}
            onClick={() => setFlipped(f => !f)}
            style={{
              minHeight: 300,
              borderRadius: 28,
              background: flipped
                ? `linear-gradient(145deg, ${theme.accent}18, rgba(255,255,255,0.04))`
                : "rgba(255,255,255,0.04)",
              border: flipped
                ? `1.5px solid ${theme.accent}55`
                : "1.5px solid rgba(255,255,255,0.1)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              padding: 36, textAlign: "center",
              cursor: "pointer",
              backdropFilter: "blur(20px)",
              boxShadow: flipped
                ? `0 32px 80px ${theme.accent}22, inset 0 1px 0 rgba(255,255,255,0.08)`
                : "0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
              transition: "border 0.3s, box-shadow 0.3s, background 0.3s",
              animation: !visible
                ? (animDir === "left" ? "slideOutLeft 0.28s ease forwards" : "slideOutRight 0.28s ease forwards")
                : "slideIn 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Subtle pattern overlay */}
            <div style={{
              position: "absolute", inset: 0, opacity: 0.03,
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              pointerEvents: "none",
            }} />

            {/* Category tag */}
            <div style={{
              position: "absolute", top: 18, left: 18,
              fontSize: 10, letterSpacing: 2, color: theme.accent,
              fontFamily: "monospace", textTransform: "uppercase", opacity: 0.8,
            }}>{card.cat}</div>

            {/* Card number */}
            <div style={{
              position: "absolute", top: 18, right: 18,
              fontSize: 11, color: "rgba(255,255,255,0.25)", fontFamily: "monospace",
            }}>{idx + 1}/{total}</div>

            {/* Known badge */}
            {known.has(card.ar) && (
              <div style={{
                position: "absolute", bottom: 16, right: 16,
                fontSize: 10, padding: "3px 8px", borderRadius: 99,
                background: `${theme.accent}33`, color: theme.accent,
                fontFamily: "monospace", fontWeight: 700,
              }}>✓ HAFAL</div>
            )}

            {!flipped ? (
              <div style={{ animation: "flipIn 0.25s ease" }}>
                <div style={{ fontSize: 64, marginBottom: 12, lineHeight: 1 }}>{card.emoji}</div>
                <div style={{
                  fontSize: isFrontArabic ? 56 : 28,
                  fontFamily: isFrontArabic ? "serif" : "'Georgia', serif",
                  color: "#ffffff",
                  fontWeight: isFrontArabic ? 400 : 700,
                  lineHeight: 1.3,
                  textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                  direction: isFrontArabic ? "rtl" : "ltr",
                }}>{front}</div>
                <div style={{ marginTop: 20, fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>
                  ketuk untuk lihat arti ↓
                </div>
              </div>
            ) : (
              <div style={{ animation: "flipIn 0.25s ease" }}>
                <div style={{ fontSize: 64, marginBottom: 12, lineHeight: 1 }}>{card.emoji}</div>
                <div style={{ fontSize: 12, color: theme.accent, fontFamily: "monospace", marginBottom: 8, letterSpacing: 2 }}>
                  ARTINYA
                </div>
                <div style={{
                  fontSize: isBackArabic ? 52 : 30,
                  fontFamily: isBackArabic ? "serif" : "'Georgia', serif",
                  color: "#ffffff",
                  fontWeight: isBackArabic ? 400 : 800,
                  lineHeight: 1.3,
                  direction: isBackArabic ? "rtl" : "ltr",
                }}>{back}</div>
                {!isBackArabic && (
                  <div style={{
                    marginTop: 12, fontSize: 36,
                    fontFamily: "serif", color: theme.accent, opacity: 0.6,
                    direction: "rtl",
                  }}>{card.ar}</div>
                )}
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button className="action-btn" onClick={() => goNext("unknown")} style={{
              flex: 1, padding: "14px 0", borderRadius: 16,
              background: "rgba(239,68,68,0.15)",
              border: "1.5px solid rgba(239,68,68,0.3)",
              color: "#f87171", fontSize: 15, fontWeight: 700, cursor: "pointer",
              transition: "all 0.2s", fontFamily: "Georgia, serif",
            }}>← Belum Hafal</button>

            <button className="nav-btn" onClick={() => setFlipped(f => !f)} style={{
              padding: "14px 18px", borderRadius: 16,
              background: "rgba(255,255,255,0.07)",
              border: "1.5px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.6)", fontSize: 18, cursor: "pointer",
              transition: "all 0.2s",
            }}>↕</button>

            <button className="action-btn" onClick={() => goNext("known")} style={{
              flex: 1, padding: "14px 0", borderRadius: 16,
              background: `${theme.accent}22`,
              border: `1.5px solid ${theme.accent}55`,
              color: theme.accent, fontSize: 15, fontWeight: 700, cursor: "pointer",
              transition: "all 0.2s", fontFamily: "Georgia, serif",
            }}>Hafal →</button>
          </div>

          {/* Prev / shuffle */}
          <div style={{ display: "flex", gap: 10, marginTop: 10, justifyContent: "center" }}>
            <button className="nav-btn" onClick={goPrev} style={{
              padding: "8px 18px", borderRadius: 10,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.4)", fontSize: 12, cursor: "pointer",
              transition: "all 0.2s", fontFamily: "monospace",
            }}>← Kembali</button>
            <button className="nav-btn" onClick={() => {
              setDeck(d => shuffle([...d]));
              setIdx(0); setFlipped(false);
            }} style={{
              padding: "8px 18px", borderRadius: 10,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.4)", fontSize: 12, cursor: "pointer",
              transition: "all 0.2s", fontFamily: "monospace",
            }}>🔀 Acak</button>
          </div>

          {/* Keyboard hint */}
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", letterSpacing: 1 }}>
            SPASI = balik &nbsp;|&nbsp; ← belum hafal &nbsp;|&nbsp; → hafal
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: 60, color: "rgba(255,255,255,0.4)" }}>
          <div style={{ fontSize: 48 }}>🎉</div>
          <div style={{ fontSize: 20, marginTop: 12, fontWeight: 700, color: "#fff" }}>Semua sudah ditandai hafal!</div>
          <button onClick={() => { setKnown(new Set()); setFilterMode("all"); }} style={{
            marginTop: 20, padding: "12px 28px", borderRadius: 12,
            background: theme.accent, color: "#fff", border: "none",
            fontSize: 14, fontWeight: 700, cursor: "pointer",
          }}>Mulai Ulang</button>
        </div>
      )}
    </div>
  );
}
