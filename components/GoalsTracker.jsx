// ── Shared view sub-components ───────────────────────────────────────

const RingGoal = ({ goal }) => {
  const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
  const r = 28, circ = 2 * Math.PI * r;
  return (
    <div style={gStyles.ringItem}>
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke={goal.light} strokeWidth="7" />
        <circle cx="36" cy="36" r={r} fill="none" stroke={goal.color} strokeWidth="7"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)}
          strokeLinecap="round" transform="rotate(-90 36 36)"
          style={{ transition: "stroke-dashoffset 0.6s ease" }} />
        <text x="36" y="37" textAnchor="middle" fontSize="12" fontWeight="800" fill={goal.color} fontFamily="Nunito,sans-serif">{pct}%</text>
        <text x="36" y="49" textAnchor="middle" fontSize="10" fill="#b88fa0" fontFamily="Nunito,sans-serif">{goal.emoji}</text>
      </svg>
      <div style={gStyles.ringLabel}>{goal.label}</div>
      <div style={gStyles.ringVal}>{goal.current}<span style={gStyles.ringOf}>/{goal.target}</span></div>
    </div>
  );
};

const BarGoal = ({ goal, onUpdate }) => {
  const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
  return (
    <div style={gStyles.barRow}>
      <div style={gStyles.barTop}>
        <div style={gStyles.barLabel}><span>{goal.emoji}</span>{goal.label}</div>
        <div style={gStyles.barControls}>
          <button onClick={() => onUpdate(goal.id, -1)} style={{ ...gStyles.stepBtn, color: goal.color }}>−</button>
          <span style={{ ...gStyles.barVal, color: goal.color }}>{goal.current}<span style={gStyles.barOf}>/{goal.target} {goal.unit}</span></span>
          <button onClick={() => onUpdate(goal.id, 1)} style={{ ...gStyles.stepBtn, color: goal.color }}>+</button>
          <span style={gStyles.pct}>{pct}%</span>
        </div>
      </div>
      <div style={{ ...gStyles.track, background: goal.light }}>
        <div style={{ ...gStyles.fill, width: `${pct}%`, background: `linear-gradient(90deg,${goal.light},${goal.color})`, transition: "width 0.5s ease" }} />
      </div>
    </div>
  );
};

const ScorecardGoal = ({ goal, onUpdate }) => {
  const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
  const done = pct >= 100;
  return (
    <div style={{ ...gStyles.scoreRow, borderLeft: `3px solid ${goal.color}`, background: done ? goal.light : "#fff9fb" }}>
      <span style={{ fontSize: 18 }}>{goal.emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={gStyles.scoreLabel}>{goal.label}</div>
        <div style={gStyles.scoreUnit}>{goal.unit}</div>
      </div>
      <div style={gStyles.scoreRight}>
        <button onClick={() => onUpdate(goal.id, -1)} style={{ ...gStyles.stepBtn, color: goal.color }}>−</button>
        <div style={gStyles.scoreBig}><span style={{ color: goal.color, fontWeight: 800 }}>{goal.current}</span><span style={gStyles.scoreDenom}>/{goal.target}</span></div>
        <button onClick={() => onUpdate(goal.id, 1)} style={{ ...gStyles.stepBtn, color: goal.color }}>+</button>
      </div>
      {done && <span style={{ position: "absolute", right: 10, fontSize: 14, color: goal.color, fontWeight: 800 }}>✓</span>}
    </div>
  );
};

// ── Edit row ─────────────────────────────────────────────────────────
const EditGoalRow = ({ goal, onChange, onDelete }) => (
  <div style={gStyles.editRow}>
    <input value={goal.emoji} onChange={e => onChange(goal.id, "emoji", e.target.value)} style={gStyles.emojiInput} maxLength={2} />
    <input value={goal.label} onChange={e => onChange(goal.id, "label", e.target.value)} style={gStyles.labelInput} placeholder="Goal name" />
    <input value={goal.unit} onChange={e => onChange(goal.id, "unit", e.target.value)} style={gStyles.unitInput} placeholder="unit" />
    <span style={gStyles.editSep}>/ </span>
    <input value={goal.target} type="number" min="1" onChange={e => onChange(goal.id, "target", Number(e.target.value) || 1)} style={gStyles.targetInput} />
    <button onClick={() => onDelete(goal.id)} style={gStyles.deleteBtn}>🗑</button>
  </div>
);

// ── Goal Card ─────────────────────────────────────────────────────────
const COLORS = [
  { color: "#d4547e", light: "#fde8ef" },
  { color: "#c97ab0", light: "#f7e4f4" },
  { color: "#9b7ec8", light: "#f0eafa" },
  { color: "#7ab8d4", light: "#e4f3fa" },
  { color: "#c9829a", light: "#fdf0f4" },
];

const GoalCard = ({ title, icon, goals: initGoals, viewStyle }) => {
  const [goals, setGoals] = React.useState(initGoals);
  const [editing, setEditing] = React.useState(false);
  const [newLabel, setNewLabel] = React.useState("");

  const update = (id, delta) => setGoals(goals.map(g => g.id === id ? { ...g, current: Math.max(0, Math.min(g.target, g.current + delta)) } : g));
  const changeField = (id, field, val) => setGoals(goals.map(g => g.id === id ? { ...g, [field]: val } : g));
  const deleteGoal = (id) => setGoals(goals.filter(g => g.id !== id));
  const addGoal = () => {
    if (!newLabel.trim()) return;
    const c = COLORS[goals.length % COLORS.length];
    setGoals([...goals, { id: Date.now(), label: newLabel.trim(), emoji: "✨", current: 0, target: 10, unit: "times", ...c }]);
    setNewLabel("");
  };

  return (
    <div style={gStyles.card}>
      <div style={gStyles.cardHeader}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={gStyles.cardTitle}>{title}</span>
        <button onClick={() => setEditing(!editing)} style={{ ...gStyles.editToggle, background: editing ? "#fde8ef" : "transparent", color: editing ? "#d4547e" : "#b88fa0" }}>
          {editing ? "✓ Done" : "✏️ Edit"}
        </button>
      </div>

      {editing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {goals.map(g => <EditGoalRow key={g.id} goal={g} onChange={changeField} onDelete={deleteGoal} />)}
          <div style={gStyles.addGoalRow}>
            <input value={newLabel} onChange={e => setNewLabel(e.target.value)} onKeyDown={e => e.key === "Enter" && addGoal()} placeholder="New goal name…" style={gStyles.addGoalInput} />
            <button onClick={addGoal} style={gStyles.addGoalBtn}>+ Add</button>
          </div>
        </div>
      ) : (
        <>
          {viewStyle === "rings" && <div style={gStyles.ringsGrid}>{goals.map(g => <RingGoal key={g.id} goal={g} />)}</div>}
          {viewStyle === "bars" && <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>{goals.map(g => <BarGoal key={g.id} goal={g} onUpdate={update} />)}</div>}
          {viewStyle === "scorecard" && <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>{goals.map(g => <ScorecardGoal key={g.id} goal={g} onUpdate={update} />)}</div>}
        </>
      )}
    </div>
  );
};

// ── Main GoalsTracker ─────────────────────────────────────────────────
const GoalsTracker = () => {
  const [viewStyle, setViewStyle] = React.useState("bars");
  const views = [{ id: "bars", label: "📊 Bars" }, { id: "rings", label: "⭕ Rings" }, { id: "scorecard", label: "🗒 Scorecard" }];

  const p = { color: "#d4547e", light: "#fde8ef" };
  const m = { color: "#c97ab0", light: "#f7e4f4" };
  const v = { color: "#9b7ec8", light: "#f0eafa" };
  const t = { color: "#7ab8d4", light: "#e4f3fa" };
  const r = { color: "#c9829a", light: "#fdf0f4" };

  const dailyGoals = [
    { id: 1, label: "Steps",    emoji: "👟", current: 10200, target: 15000, unit: "steps",   ...p },
    { id: 2, label: "Water",    emoji: "💧", current: 6,     target: 8,     unit: "glasses", ...t },
    { id: 3, label: "Sleep",    emoji: "🌙", current: 7,     target: 8,     unit: "hours",   ...v },
    { id: 4, label: "Calories", emoji: "🥗", current: 1650,  target: 2000,  unit: "kcal",    ...m },
  ];
  const monthlyGoals = [
    { id: 1, label: "Workouts",  emoji: "💪", current: 14, target: 20, unit: "sessions", ...p },
    { id: 2, label: "Books Read",emoji: "📚", current: 2,  target: 3,  unit: "books",    ...m },
    { id: 3, label: "Self Care", emoji: "🛁", current: 8,  target: 12, unit: "sessions", ...r },
    { id: 4, label: "Savings",   emoji: "💰", current: 800,target: 1000,unit: "dollars", ...v },
  ];
  const yearlyGoals = [
    { id: 1, label: "Fitness",  emoji: "🏃‍♀️", current: 65,   target: 200,   unit: "workouts", ...p },
    { id: 2, label: "Reading",  emoji: "📖", current: 12,   target: 30,    unit: "books",    ...m },
    { id: 3, label: "Travel",   emoji: "✈️", current: 2,    target: 5,     unit: "trips",    ...t },
    { id: 4, label: "Savings",  emoji: "💰", current: 3200, target: 10000, unit: "dollars",  ...v },
    { id: 5, label: "Courses",  emoji: "🎯", current: 1,    target: 3,     unit: "completed",...r },
  ];

  return (
    <div style={gStyles.wrapper}>
      <div style={gStyles.switcher}>
        <span style={gStyles.switchLabel}>View as:</span>
        {views.map(v2 => (
          <button key={v2.id} onClick={() => setViewStyle(v2.id)}
            style={{ ...gStyles.viewBtn, ...(viewStyle === v2.id ? gStyles.viewBtnActive : {}) }}>
            {v2.label}
          </button>
        ))}
      </div>
      <GoalCard title="Daily Goals"   icon="🌸" goals={dailyGoals}   viewStyle={viewStyle} />
      <GoalCard title="Monthly Goals" icon="📅" goals={monthlyGoals} viewStyle={viewStyle} />
      <GoalCard title="Yearly Goals"  icon="⭐" goals={yearlyGoals}  viewStyle={viewStyle} />
    </div>
  );
};

const gStyles = {
  wrapper: { display: "flex", flexDirection: "column", gap: 16 },
  switcher: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  switchLabel: { fontSize: 12, color: "#b88fa0", fontFamily: "'Nunito',sans-serif", fontWeight: 700 },
  viewBtn: { fontSize: 12, padding: "5px 12px", borderRadius: 10, border: "1.5px solid #fbc8d8", background: "#fff", color: "#9b7282", cursor: "pointer", fontFamily: "'Nunito',sans-serif", fontWeight: 700, transition: "all 0.15s" },
  viewBtnActive: { background: "linear-gradient(135deg,#f5a3be,#d4547e)", color: "#fff", borderColor: "#d4547e" },
  card: { background: "#fff", borderRadius: 20, padding: "18px 20px", boxShadow: "0 4px 24px rgba(180,80,110,0.08)", display: "flex", flexDirection: "column", gap: 14 },
  cardHeader: { display: "flex", alignItems: "center", gap: 8 },
  cardTitle: { flex: 1, fontSize: 16, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond',serif", letterSpacing: 0.3 },
  editToggle: { fontSize: 11, padding: "4px 10px", borderRadius: 9, border: "1.5px solid #fbc8d8", cursor: "pointer", fontFamily: "'Nunito',sans-serif", fontWeight: 700, transition: "all 0.15s" },
  // Edit rows
  editRow: { display: "flex", alignItems: "center", gap: 6, padding: "5px 0" },
  emojiInput: { width: 32, padding: "4px 6px", borderRadius: 7, border: "1.5px solid #fbc8d8", fontSize: 14, textAlign: "center", fontFamily: "'Nunito',sans-serif", outline: "none", background: "#fff9fb" },
  labelInput: { flex: 2, padding: "5px 9px", borderRadius: 7, border: "1.5px solid #fbc8d8", fontSize: 12, fontFamily: "'Nunito',sans-serif", color: "#4a2535", outline: "none", background: "#fff9fb" },
  unitInput: { flex: 1, padding: "5px 9px", borderRadius: 7, border: "1.5px solid #fbc8d8", fontSize: 12, fontFamily: "'Nunito',sans-serif", color: "#4a2535", outline: "none", background: "#fff9fb" },
  editSep: { fontSize: 13, color: "#b88fa0", fontFamily: "'Nunito',sans-serif" },
  targetInput: { width: 60, padding: "5px 8px", borderRadius: 7, border: "1.5px solid #fbc8d8", fontSize: 12, fontFamily: "'Nunito',sans-serif", color: "#4a2535", outline: "none", background: "#fff9fb", textAlign: "center" },
  deleteBtn: { background: "none", border: "none", cursor: "pointer", fontSize: 14, opacity: 0.6 },
  addGoalRow: { display: "flex", gap: 6, marginTop: 4 },
  addGoalInput: { flex: 1, padding: "7px 12px", borderRadius: 9, border: "1.5px dashed #fbc8d8", fontSize: 13, fontFamily: "'Nunito',sans-serif", color: "#4a2535", background: "#fff9fb", outline: "none" },
  addGoalBtn: { padding: "7px 14px", borderRadius: 9, background: "linear-gradient(135deg,#f5a3be,#d4547e)", color: "#fff", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "'Nunito',sans-serif", fontWeight: 700 },
  // Rings
  ringsGrid: { display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-around" },
  ringItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 },
  ringLabel: { fontSize: 11, fontWeight: 700, color: "#4a2535", fontFamily: "'Nunito',sans-serif", textAlign: "center" },
  ringVal: { fontSize: 12, color: "#9b7282", fontFamily: "'Nunito',sans-serif" },
  ringOf: { fontSize: 10, color: "#b88fa0" },
  // Bars
  barRow: { display: "flex", flexDirection: "column", gap: 5 },
  barTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  barLabel: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: "#4a2535", fontFamily: "'Nunito',sans-serif" },
  barControls: { display: "flex", alignItems: "center", gap: 4 },
  barVal: { fontSize: 13, fontWeight: 800, fontFamily: "'Nunito',sans-serif" },
  barOf: { fontSize: 10, color: "#b88fa0", fontWeight: 400 },
  pct: { fontSize: 11, color: "#b88fa0", fontFamily: "'Nunito',sans-serif", minWidth: 30, textAlign: "right" },
  track: { height: 7, borderRadius: 10, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 10 },
  stepBtn: { background: "none", border: "none", fontSize: 18, cursor: "pointer", lineHeight: 1, padding: "0 2px", fontWeight: 300 },
  // Scorecard
  scoreRow: { display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 12, position: "relative", overflow: "hidden" },
  scoreLabel: { fontSize: 13, fontWeight: 700, color: "#4a2535", fontFamily: "'Nunito',sans-serif" },
  scoreUnit: { fontSize: 10, color: "#b88fa0", fontFamily: "'Nunito',sans-serif", textTransform: "uppercase", letterSpacing: 0.4 },
  scoreRight: { display: "flex", alignItems: "center", gap: 4 },
  scoreBig: { fontSize: 16, fontFamily: "'Nunito',sans-serif", minWidth: 60, textAlign: "center" },
  scoreDenom: { fontSize: 11, color: "#b88fa0", fontWeight: 400 },
};

Object.assign(window, { GoalsTracker });
