const PowerList = () => {
  const [items, setItems] = React.useState([
    { id: 1, text: "Finish Q2 strategy presentation", done: false },
    { id: 2, text: "30-min cardio session", done: true },
    { id: 3, text: "Call Dr. Chen to confirm appointment", done: false },
    { id: 4, text: "Review and respond to priority emails", done: false },
    { id: 5, text: "Meal prep for the week", done: false },
  ]);
  const [editing, setEditing] = React.useState(null);
  const [editVal, setEditVal] = React.useState("");
  const [hovered, setHovered] = React.useState(null);

  const toggle = (id) => setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i));
  const save = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, text: editVal } : i));
    setEditing(null);
  };
  const startEdit = (item) => { setEditing(item.id); setEditVal(item.text); };

  const allDone = items.every(i => i.done);
  const doneCount = items.filter(i => i.done).length;

  return (
    <div style={plStyles.card}>
      {/* Header */}
      <div style={plStyles.header}>
        <div style={plStyles.crown}>👑</div>
        <div>
          <div style={plStyles.title}>Power List</div>
          <div style={plStyles.sub}>Top 5 non-negotiables today</div>
        </div>
        <div style={plStyles.scorePill}>
          <span style={{ ...plStyles.scoreNum, color: doneCount === 5 ? "#d4547e" : "#4a2535" }}>{doneCount}</span>
          <span style={plStyles.scoreOf}>/5</span>
        </div>
      </div>

      {/* Celebration banner */}
      {allDone && (
        <div style={plStyles.celebrate}>
          🎉 You crushed your Power List today, Micaela!
        </div>
      )}

      {/* Items */}
      <div style={plStyles.list}>
        {items.map((item, idx) => (
          <div
            key={item.id}
            style={{ ...plStyles.row, background: hovered === item.id ? "#fff9fb" : "transparent" }}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Number badge */}
            <div style={{ ...plStyles.numBadge, background: item.done ? "linear-gradient(135deg,#f5a3be,#d4547e)" : "#fde8ef", color: item.done ? "#fff" : "#d4547e" }}>
              {item.done ? "✓" : idx + 1}
            </div>

            {/* Text or edit input */}
            {editing === item.id ? (
              <input
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") save(item.id); if (e.key === "Escape") setEditing(null); }}
                onBlur={() => save(item.id)}
                style={plStyles.editInput}
                autoFocus
              />
            ) : (
              <span
                onClick={() => startEdit(item)}
                style={{ ...plStyles.text, textDecoration: item.done ? "line-through" : "none", opacity: item.done ? 0.45 : 1 }}
              >
                {item.text}
              </span>
            )}

            {/* Checkbox */}
            <button onClick={() => toggle(item.id)} style={item.done ? plStyles.cbOn : plStyles.cbOff} title="Mark done" />
          </div>
        ))}
      </div>

      {/* Progress strip */}
      <div style={plStyles.strip}>
        {items.map((item, idx) => (
          <div
            key={item.id}
            style={{
              ...plStyles.stripSeg,
              background: item.done ? "linear-gradient(90deg,#f5a3be,#d4547e)" : "#fde8ef",
              transition: "background 0.4s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
};

const plStyles = {
  card: { background: "linear-gradient(145deg,#fff8fa,#fff0f5)", borderRadius: 20, padding: "22px 24px", boxShadow: "0 4px 28px rgba(180,80,110,0.12)", border: "1px solid #fbc8d8", display: "flex", flexDirection: "column", gap: 16 },
  header: { display: "flex", alignItems: "center", gap: 12 },
  crown: { fontSize: 28, lineHeight: 1 },
  title: { fontSize: 19, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond', serif", letterSpacing: 0.3, lineHeight: 1.2 },
  sub: { fontSize: 11, color: "#c9829a", fontFamily: "'Nunito', sans-serif", marginTop: 1 },
  scorePill: { marginLeft: "auto", background: "#fff", borderRadius: 14, padding: "6px 14px", boxShadow: "0 2px 10px rgba(180,80,110,0.1)", display: "flex", alignItems: "baseline", gap: 2 },
  scoreNum: { fontSize: 26, fontWeight: 800, fontFamily: "'Cormorant Garamond', serif", transition: "color 0.3s" },
  scoreOf: { fontSize: 13, color: "#b88fa0", fontFamily: "'Nunito', sans-serif" },
  celebrate: { background: "linear-gradient(135deg,#fde8ef,#f7c8d8)", borderRadius: 12, padding: "10px 14px", fontSize: 13, color: "#8b3a52", fontFamily: "'Nunito', sans-serif", fontWeight: 700, textAlign: "center" },
  list: { display: "flex", flexDirection: "column", gap: 6 },
  row: { display: "flex", alignItems: "center", gap: 12, padding: "8px 10px", borderRadius: 12, transition: "background 0.15s", cursor: "default" },
  numBadge: { width: 26, height: 26, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, fontFamily: "'Nunito', sans-serif", flexShrink: 0, transition: "all 0.3s" },
  text: { flex: 1, fontSize: 14, color: "#4a2535", fontFamily: "'Nunito', sans-serif", cursor: "text", transition: "opacity 0.2s, text-decoration 0.2s" },
  editInput: { flex: 1, padding: "5px 10px", borderRadius: 8, border: "1.5px solid #d4547e", fontSize: 14, fontFamily: "'Nunito', sans-serif", color: "#4a2535", background: "#fff", outline: "none" },
  cbOff: { width: 22, height: 22, borderRadius: 7, border: "2px solid #f5a3be", background: "transparent", cursor: "pointer", flexShrink: 0, transition: "all 0.2s" },
  cbOn: { width: 22, height: 22, borderRadius: 7, border: "2px solid #d4547e", background: "linear-gradient(135deg,#f5a3be,#d4547e)", cursor: "pointer", flexShrink: 0 },
  strip: { display: "flex", gap: 4, height: 5, borderRadius: 10, overflow: "hidden" },
  stripSeg: { flex: 1, borderRadius: 10 },
};

Object.assign(window, { PowerList });
