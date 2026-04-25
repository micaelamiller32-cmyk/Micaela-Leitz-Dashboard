const CalendarWidget = () => {
  const today = new Date();
  const [viewDate, setViewDate] = React.useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [events, setEvents] = React.useState({
    [`${today.getFullYear()}-${today.getMonth()}-3`]: ["Dentist 10am"],
    [`${today.getFullYear()}-${today.getMonth()}-8`]: ["Brunch with Sara"],
    [`${today.getFullYear()}-${today.getMonth()}-15`]: ["Team meeting", "Pilates 6pm"],
    [`${today.getFullYear()}-${today.getMonth()}-22`]: ["Hair appointment"],
    [`${today.getFullYear()}-${today.getMonth()}-today.getDate()`]: ["Today"],
    [`${today.getFullYear()}-${today.getMonth()}-28`]: ["Dinner date 🌹"],
  });
  const [selected, setSelected] = React.useState(today.getDate());
  const [showInput, setShowInput] = React.useState(false);
  const [newEvent, setNewEvent] = React.useState("");

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dayNames = ["Su","Mo","Tu","We","Th","Fr","Sa"];

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const key = (d) => `${year}-${month}-${d}`;
  const hasEvent = (d) => events[key(d)] && events[key(d)].length > 0;
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const addEvent = () => {
    if (!newEvent.trim()) return;
    setEvents(prev => ({ ...prev, [key(selected)]: [...(prev[key(selected)] || []), newEvent.trim()] }));
    setNewEvent("");
    setShowInput(false);
  };

  const selectedEvents = events[key(selected)] || [];

  return (
    <div style={calStyles.card}>
      <div style={calStyles.header}>
        <button style={calStyles.navBtn} onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
        <span style={calStyles.monthTitle}>{monthNames[month]} {year}</span>
        <button style={calStyles.navBtn} onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
      </div>

      <div style={calStyles.grid}>
        {dayNames.map(d => <div key={d} style={calStyles.dayName}>{d}</div>)}
        {cells.map((d, i) => (
          <div
            key={i}
            onClick={() => d && setSelected(d)}
            style={{
              ...calStyles.cell,
              ...(d === selected ? calStyles.cellSelected : {}),
              ...(isToday(d) && d !== selected ? calStyles.cellToday : {}),
              ...(d ? calStyles.cellActive : {}),
            }}
          >
            {d && (
              <>
                <span>{d}</span>
                {hasEvent(d) && <span style={{ ...calStyles.dot, background: d === selected ? "#fff" : "#d4547e" }} />}
              </>
            )}
          </div>
        ))}
      </div>

      <div style={calStyles.eventsBox}>
        <div style={calStyles.eventsHeader}>
          <span style={calStyles.eventsTitle}>
            {monthNames[month].slice(0,3)} {selected}
          </span>
          <button onClick={() => setShowInput(!showInput)} style={calStyles.addEvtBtn}>+ Event</button>
        </div>
        {showInput && (
          <div style={calStyles.inputRow}>
            <input
              value={newEvent}
              onChange={e => setNewEvent(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addEvent()}
              placeholder="Event name…"
              style={calStyles.input}
              autoFocus
            />
            <button onClick={addEvent} style={calStyles.saveBtn}>✓</button>
          </div>
        )}
        {selectedEvents.length === 0
          ? <div style={calStyles.noEvents}>No events — enjoy the day! 🌸</div>
          : selectedEvents.map((ev, i) => (
            <div key={i} style={calStyles.eventItem}>
              <span style={calStyles.eventDot} />
              <span style={calStyles.eventText}>{ev}</span>
            </div>
          ))
        }
      </div>
    </div>
  );
};

const calStyles = {
  card: { background: "#fff", borderRadius: 20, padding: "22px 20px", boxShadow: "0 4px 24px rgba(180,80,110,0.08)", display: "flex", flexDirection: "column", gap: 14 },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  monthTitle: { fontSize: 16, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond', serif", letterSpacing: 0.3 },
  navBtn: { background: "none", border: "none", fontSize: 20, color: "#d4547e", cursor: "pointer", padding: "0 6px", lineHeight: 1 },
  grid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3 },
  dayName: { textAlign: "center", fontSize: 10, fontWeight: 700, color: "#c9829a", padding: "4px 0", fontFamily: "'Nunito', sans-serif", textTransform: "uppercase", letterSpacing: 0.5 },
  cell: { aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 9, fontSize: 12, color: "#9b7282", fontFamily: "'Nunito', sans-serif", position: "relative", gap: 2 },
  cellActive: { cursor: "pointer", transition: "background 0.15s", color: "#4a2535" },
  cellSelected: { background: "linear-gradient(135deg, #f5a3be, #d4547e)", color: "#fff", fontWeight: 700, borderRadius: 9 },
  cellToday: { background: "#fde8ef", color: "#d4547e", fontWeight: 700, borderRadius: 9 },
  dot: { width: 4, height: 4, borderRadius: "50%" },
  eventsBox: { background: "#fff9fb", borderRadius: 14, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 },
  eventsHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  eventsTitle: { fontSize: 13, fontWeight: 700, color: "#4a2535", fontFamily: "'Nunito', sans-serif" },
  addEvtBtn: { fontSize: 11, color: "#d4547e", background: "#fde8ef", border: "none", borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700 },
  inputRow: { display: "flex", gap: 6 },
  input: { flex: 1, padding: "7px 11px", borderRadius: 9, border: "1.5px solid #fbc8d8", fontSize: 12, fontFamily: "'Nunito', sans-serif", color: "#4a2535", background: "#fff", outline: "none" },
  saveBtn: { width: 30, height: 30, borderRadius: 9, background: "#d4547e", color: "#fff", border: "none", cursor: "pointer", fontSize: 14 },
  noEvents: { fontSize: 12, color: "#b88fa0", fontFamily: "'Nunito', sans-serif", textAlign: "center", padding: "4px 0" },
  eventItem: { display: "flex", alignItems: "center", gap: 8 },
  eventDot: { width: 7, height: 7, borderRadius: "50%", background: "#f5a3be", flexShrink: 0 },
  eventText: { fontSize: 12, color: "#4a2535", fontFamily: "'Nunito', sans-serif" },
};

Object.assign(window, { CalendarWidget });
