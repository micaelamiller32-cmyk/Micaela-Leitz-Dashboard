const TodoList = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: "Morning yoga session", done: true, priority: "high" },
    { id: 2, text: "Review quarterly report", done: false, priority: "high" },
    { id: 3, text: "Call Mom 💕", done: false, priority: "medium" },
    { id: 4, text: "Pick up groceries", done: true, priority: "low" },
    { id: 5, text: "Read 30 minutes", done: false, priority: "medium" },
    { id: 6, text: "Skin care routine", done: true, priority: "low" },
    { id: 7, text: "Plan weekend trip", done: false, priority: "medium" },
  ]);
  const [input, setInput] = React.useState("");
  const [hovered, setHovered] = React.useState(null);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false, priority: "medium" }]);
    setInput("");
  };

  const toggle = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTasks(tasks.filter(t => t.id !== id));

  const completed = tasks.filter(t => t.done).length;
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div style={todoStyles.card}>
      <div style={todoStyles.header}>
        <div>
          <div style={todoStyles.title}>✅ Today's Tasks</div>
          <div style={todoStyles.sub}>{completed} of {tasks.length} complete</div>
        </div>
        <div style={todoStyles.pctBadge}>{pct}%</div>
      </div>

      <div style={todoStyles.progressTrack}>
        <div style={{ ...todoStyles.progressFill, width: `${pct}%` }} />
      </div>

      <div style={todoStyles.list}>
        {tasks.map(task => (
          <div
            key={task.id}
            style={{ ...todoStyles.item, background: hovered === task.id ? "#fdf0f4" : "transparent" }}
            onMouseEnter={() => setHovered(task.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <button onClick={() => toggle(task.id)} style={task.done ? todoStyles.cbDone : todoStyles.cb}>
              {task.done && <span style={{ fontSize: 11, color: "#fff", fontWeight: 700 }}>✓</span>}
            </button>
            <span style={{ ...todoStyles.taskText, textDecoration: task.done ? "line-through" : "none", opacity: task.done ? 0.45 : 1 }}>
              {task.text}
            </span>
            <button onClick={() => remove(task.id)} style={{ ...todoStyles.del, opacity: hovered === task.id ? 1 : 0 }}>×</button>
          </div>
        ))}
      </div>

      <div style={todoStyles.addRow}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Add a new task…"
          style={todoStyles.input}
        />
        <button onClick={addTask} style={todoStyles.addBtn}>+</button>
      </div>
    </div>
  );
};

const todoStyles = {
  card: { background: "#fff", borderRadius: 20, padding: "24px 26px", boxShadow: "0 4px 24px rgba(180,80,110,0.08)", display: "flex", flexDirection: "column", gap: 14 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  title: { fontSize: 17, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond', serif", letterSpacing: 0.3 },
  sub: { fontSize: 12, color: "#b88fa0", marginTop: 2, fontFamily: "'Nunito', sans-serif" },
  pctBadge: { fontSize: 22, fontWeight: 800, color: "#d4547e", fontFamily: "'Cormorant Garamond', serif" },
  progressTrack: { height: 6, background: "#fde8ef", borderRadius: 10, overflow: "hidden" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #f5a3be, #d4547e)", borderRadius: 10, transition: "width 0.6s ease" },
  list: { display: "flex", flexDirection: "column", gap: 4, maxHeight: 280, overflowY: "auto" },
  item: { display: "flex", alignItems: "center", gap: 12, padding: "8px 10px", borderRadius: 12, transition: "background 0.15s ease", cursor: "default" },
  cb: { width: 22, height: 22, borderRadius: 7, border: "2px solid #f5a3be", background: "transparent", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" },
  cbDone: { width: 22, height: 22, borderRadius: 7, border: "2px solid #d4547e", background: "linear-gradient(135deg, #f5a3be, #d4547e)", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" },
  taskText: { flex: 1, fontSize: 14, color: "#4a2535", fontFamily: "'Nunito', sans-serif", transition: "opacity 0.2s" },
  del: { background: "none", border: "none", color: "#d4547e", fontSize: 18, cursor: "pointer", lineHeight: 1, padding: "0 4px", transition: "opacity 0.15s", fontWeight: 300 },
  addRow: { display: "flex", gap: 8, marginTop: 4 },
  input: { flex: 1, padding: "10px 14px", borderRadius: 12, border: "1.5px solid #fbc8d8", fontSize: 13, fontFamily: "'Nunito', sans-serif", color: "#4a2535", background: "#fff9fb", outline: "none" },
  addBtn: { width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #f5a3be, #d4547e)", color: "#fff", border: "none", fontSize: 22, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 300, lineHeight: 1, flexShrink: 0 },
};

Object.assign(window, { TodoList });
