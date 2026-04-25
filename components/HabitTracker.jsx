const HabitTracker = () => {
  const [sections, setSections] = React.useState([
    {
      id: "morning", label: "🌅 Morning", open: true,
      habits: [
        { id: 1, label: "Weight Myself", emoji: "⚖️", streak: 5, total: 12, done: false },
        { id: 2, label: "12 oz Water", emoji: "💧", streak: 14, total: 42, done: true },
        { id: 3, label: "Supplements", emoji: "💊", streak: 21, total: 58, done: false },
        { id: 4, label: "Cardio", emoji: "🏃‍♀️", streak: 7, total: 31, done: true },
        { id: 5, label: "Review Goals", emoji: "🎯", streak: 9, total: 24, done: false },
      ]
    },
    {
      id: "midday", label: "☀️ Midday", open: true,
      habits: [
        { id: 6, label: "Review Goals", emoji: "🎯", streak: 6, total: 18, done: false },
        { id: 7, label: "Supplements", emoji: "💊", streak: 15, total: 40, done: false },
      ]
    },
    {
      id: "evening", label: "🌙 Evening", open: true,
      habits: [
        { id: 8, label: "Supplements", emoji: "💊", streak: 18, total: 50, done: false },
        { id: 9, label: "Daily Win & Learning", emoji: "✨", streak: 3, total: 10, done: false },
        { id: 10, label: "Power List for Tomorrow", emoji: "👑", streak: 5, total: 14, done: false },
      ]
    }
  ]);

  const [hovered, setHovered] = React.useState(null);
  const [adding, setAdding] = React.useState(null);
  const [newLabel, setNewLabel] = React.useState("");

  const toggleHabit = (secId, habitId) => {
    setSections(sections.map(s => s.id !== secId ? s : {
      ...s,
      habits: s.habits.map(h => h.id !== habitId ? h : {
        ...h, done: !h.done,
        streak: !h.done ? h.streak + 1 : Math.max(0, h.streak - 1),
        total: !h.done ? h.total + 1 : h.total,
      })
    }));
  };

  const toggleSection = (secId) => {
    setSections(sections.map(s => s.id === secId ? { ...s, open: !s.open } : s));
  };

  const addHabit = (secId) => {
    if (!newLabel.trim()) return;
    setSections(sections.map(s => s.id !== secId ? s : {
      ...s,
      habits: [...s.habits, { id: Date.now(), label: newLabel.trim(), emoji: "✨", streak: 0, total: 0, done: false }]
    }));
    setNewLabel("");
    setAdding(null);
  };

  const totalHabits = sections.reduce((a, s) => a + s.habits.length, 0);
  const totalDone = sections.reduce((a, s) => a + s.habits.filter(h => h.done).length, 0);
  const pct = totalHabits ? Math.round((totalDone / totalHabits) * 100) : 0;

  const streakColor = (s) => s >= 14 ? "#d4547e" : s >= 7 ? "#c97ab0" : s >= 3 ? "#c9829a" : "#b88fa0";

  const sectionColors = { morning: "#f9c85a", midday: "#f5a3be", evening: "#9b7ec8" };
  const sectionLight = { morning: "#fffbee", midday: "#fff0f5", evening: "#f5f0ff" };

  return (
    <div style={hbStyles.card}>
      {/* Header */}
      <div style={hbStyles.header}>
        <div>
          <div style={hbStyles.title}>💪 Habit Tracker</div>
          <div style={hbStyles.sub}>{totalDone} of {totalHabits} done today</div>
        </div>
        <svg width="54" height="54" viewBox="0 0 54 54">
          <circle cx="27" cy="27" r="22" fill="none" stroke="#fde8ef" strokeWidth="5" />
          <circle cx="27" cy="27" r="22" fill="none" stroke="#d4547e" strokeWidth="5"
            strokeDasharray={`${2 * Math.PI * 22}`}
            strokeDashoffset={`${2 * Math.PI * 22 * (1 - pct / 100)}`}
            strokeLinecap="round"
            transform="rotate(-90 27 27)"
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
          <text x="27" y="32" textAnchor="middle" fontSize="13" fontWeight="800" fill="#d4547e" fontFamily="Nunito,sans-serif">{pct}%</text>
        </svg>
      </div>

      {/* Sections */}
      {sections.map(sec => {
        const secDone = sec.habits.filter(h => h.done).length;
        const secColor = sectionColors[sec.id] || "#d4547e";
        const secBg = sectionLight[sec.id] || "#fff9fb";
        return (
          <div key={sec.id} style={hbStyles.section}>
            {/* Section Header */}
            <button onClick={() => toggleSection(sec.id)} style={{ ...hbStyles.secHeader, background: secBg }}>
              <span style={hbStyles.secLabel}>{sec.label}</span>
              <span style={{ ...hbStyles.secCount, color: secColor }}>{secDone}/{sec.habits.length}</span>
              <span style={{ ...hbStyles.secChevron, transform: sec.open ? "rotate(180deg)" : "rotate(0deg)" }}>⌄</span>
            </button>

            {/* Section habits */}
            {sec.open && (
              <div style={hbStyles.habitList}>
                {sec.habits.map(h => (
                  <div
                    key={h.id}
                    style={{ ...hbStyles.row, background: hovered === h.id ? "#fff9fb" : "transparent" }}
                    onMouseEnter={() => setHovered(h.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <button
                      onClick={() => toggleHabit(sec.id, h.id)}
                      style={h.done ? hbStyles.cbOn : hbStyles.cbOff}
                    >
                      {h.done && <span style={{ fontSize: 10, color: "#fff", fontWeight: 800 }}>✓</span>}
                    </button>
                    <span style={hbStyles.emoji}>{h.emoji}</span>
                    <span style={{ ...hbStyles.label, opacity: h.done ? 0.5 : 1, textDecoration: h.done ? "line-through" : "none" }}>{h.label}</span>
                    <span style={{ ...hbStyles.streak, color: streakColor(h.streak) }}>🔥 {h.streak}</span>
                    <span style={hbStyles.total}>{h.total}×</span>
                  </div>
                ))}
                {/* Add habit to section */}
                {adding === sec.id ? (
                  <div style={hbStyles.addRow}>
                    <input
                      value={newLabel}
                      onChange={e => setNewLabel(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter") addHabit(sec.id); if (e.key === "Escape") setAdding(null); }}
                      placeholder="Habit name…"
                      style={hbStyles.addInput}
                      autoFocus
                    />
                    <button onClick={() => addHabit(sec.id)} style={hbStyles.saveBtn}>✓</button>
                    <button onClick={() => setAdding(null)} style={hbStyles.cancelBtn}>×</button>
                  </div>
                ) : (
                  <button onClick={() => setAdding(sec.id)} style={hbStyles.addHabitBtn}>+ habit</button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const hbStyles = {
  card: { background: "#fff", borderRadius: 20, padding: "22px 24px", boxShadow: "0 4px 24px rgba(180,80,110,0.08)", display: "flex", flexDirection: "column", gap: 14 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  title: { fontSize: 17, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond', serif", letterSpacing: 0.3 },
  sub: { fontSize: 12, color: "#b88fa0", marginTop: 2, fontFamily: "'Nunito', sans-serif" },
  section: { display: "flex", flexDirection: "column", gap: 0, borderRadius: 14, overflow: "hidden", border: "1px solid #fde8ef" },
  secHeader: { display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", border: "none", cursor: "pointer", width: "100%", textAlign: "left", transition: "filter 0.15s" },
  secLabel: { flex: 1, fontSize: 13, fontWeight: 700, color: "#4a2535", fontFamily: "'Nunito', sans-serif" },
  secCount: { fontSize: 12, fontWeight: 700, fontFamily: "'Nunito', sans-serif" },
  secChevron: { fontSize: 16, color: "#c9829a", transition: "transform 0.25s ease", lineHeight: 1 },
  habitList: { display: "flex", flexDirection: "column", gap: 2, padding: "8px 10px 10px" },
  row: { display: "flex", alignItems: "center", gap: 9, padding: "6px 8px", borderRadius: 10, transition: "background 0.15s", cursor: "default" },
  cbOff: { width: 21, height: 21, borderRadius: 6, border: "2px solid #f5a3be", background: "transparent", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" },
  cbOn: { width: 21, height: 21, borderRadius: 6, border: "2px solid #d4547e", background: "linear-gradient(135deg,#f5a3be,#d4547e)", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" },
  emoji: { fontSize: 15, flexShrink: 0 },
  label: { flex: 1, fontSize: 12, color: "#4a2535", fontFamily: "'Nunito', sans-serif", transition: "opacity 0.2s" },
  streak: { fontSize: 11, fontWeight: 700, fontFamily: "'Nunito', sans-serif" },
  total: { fontSize: 10, color: "#b88fa0", fontFamily: "'Nunito', sans-serif" },
  addRow: { display: "flex", gap: 5, marginTop: 4 },
  addInput: { flex: 1, padding: "6px 10px", borderRadius: 8, border: "1.5px solid #fbc8d8", fontSize: 12, fontFamily: "'Nunito', sans-serif", color: "#4a2535", background: "#fff9fb", outline: "none" },
  saveBtn: { width: 28, height: 28, borderRadius: 8, background: "#d4547e", color: "#fff", border: "none", cursor: "pointer", fontSize: 13 },
  cancelBtn: { width: 28, height: 28, borderRadius: 8, background: "#fde8ef", color: "#d4547e", border: "none", cursor: "pointer", fontSize: 16, fontWeight: 300 },
  addHabitBtn: { background: "none", border: "none", color: "#c9829a", fontSize: 11, cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, padding: "4px 8px", textAlign: "left" },
};

Object.assign(window, { HabitTracker });
