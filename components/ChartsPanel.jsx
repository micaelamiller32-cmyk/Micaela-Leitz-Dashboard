// ── Habit Heatmap ─────────────────────────────────────────────────────
const HabitHeatmap = () => {
  // Generate ~16 weeks of fake habit data (10 habits max per day)
  const today = new Date();
  const weeks = 16;
  const totalDays = weeks * 7;
  const days = [];
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    // Simulate gradual improvement trend with some randomness
    const progress = (totalDays - i) / totalDays;
    const base = 0.3 + progress * 0.5;
    const rand = Math.random();
    const pct = Math.min(1, Math.max(0, base + (rand - 0.5) * 0.3));
    days.push({ date: d, pct, count: Math.round(pct * 10) });
  }

  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dayNames = ["","M","","W","","F",""];

  const getColor = (pct) => {
    if (pct === 0) return "#fde8ef";
    if (pct < 0.3) return "#fbc8d8";
    if (pct < 0.6) return "#f5a3be";
    if (pct < 0.85) return "#e8779a";
    return "#d4547e";
  };

  // Group into weeks
  const grid = [];
  for (let w = 0; w < weeks; w++) {
    grid.push(days.slice(w * 7, w * 7 + 7));
  }

  // Month labels
  const monthLabels = [];
  grid.forEach((week, wi) => {
    const firstOfWeek = week[0];
    if (firstOfWeek && (firstOfWeek.date.getDate() <= 7 || wi === 0)) {
      monthLabels.push({ wi, label: monthNames[firstOfWeek.date.getMonth()] });
    }
  });

  const cellSize = 11;
  const gap = 2;
  const stride = cellSize + gap;

  return (
    <div style={hmStyles.wrap}>
      <div style={{ overflowX: "auto", paddingBottom: 4 }}>
        <svg width={weeks * stride + 30} height={7 * stride + 28} style={{ display: "block" }}>
          {/* Day labels */}
          {dayNames.map((d, i) => d && (
            <text key={i} x={22} y={26 + i * stride + cellSize * 0.7}
              fontSize="8" fill="#b88fa0" fontFamily="Nunito,sans-serif" textAnchor="end">{d}</text>
          ))}
          {/* Month labels */}
          {monthLabels.map(({ wi, label }) => (
            <text key={wi} x={28 + wi * stride} y={10}
              fontSize="8" fill="#b88fa0" fontFamily="Nunito,sans-serif">{label}</text>
          ))}
          {/* Cells */}
          {grid.map((week, wi) =>
            week.map((day, di) => (
              <rect key={`${wi}-${di}`}
                x={28 + wi * stride}
                y={18 + di * stride}
                width={cellSize} height={cellSize}
                rx={3}
                fill={getColor(day.pct)}
                style={{ transition: "fill 0.2s" }}
              >
                <title>{day.date.toDateString()} — {day.count}/10 habits</title>
              </rect>
            ))
          )}
        </svg>
      </div>
      {/* Legend */}
      <div style={hmStyles.legend}>
        <span style={hmStyles.legendLabel}>Less</span>
        {[0, 0.2, 0.5, 0.75, 1].map(p => (
          <div key={p} style={{ ...hmStyles.legendCell, background: getColor(p) }} />
        ))}
        <span style={hmStyles.legendLabel}>More</span>
      </div>
    </div>
  );
};

const hmStyles = {
  wrap: { display: "flex", flexDirection: "column", gap: 8 },
  legend: { display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" },
  legendLabel: { fontSize: 10, color: "#b88fa0", fontFamily: "'Nunito',sans-serif" },
  legendCell: { width: 11, height: 11, borderRadius: 3 },
};

// ── Daily Goals Completion Chart ──────────────────────────────────────
const DailyGoalsChart = () => {
  const canvasRef = React.useRef(null);
  const chartRef = React.useRef(null);

  React.useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();

    // 14 days of daily goal completion %
    const labels = [];
    const data = [];
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      labels.push(d.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      // Simulated data with trend
      const base = 50 + (13 - i) * 2.5;
      data.push(Math.min(100, Math.max(20, base + (Math.random() - 0.5) * 20)));
    }

    const ctx = canvasRef.current.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 130);
    grad.addColorStop(0, "rgba(212,84,126,0.3)");
    grad.addColorStop(1, "rgba(212,84,126,0.02)");

    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [{
          data,
          borderColor: "#d4547e",
          backgroundColor: grad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.45,
          pointBackgroundColor: data.map(v => v >= 80 ? "#d4547e" : "#fbc8d8"),
          pointRadius: 4,
          pointHoverRadius: 6,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#fff", titleColor: "#4a2535", bodyColor: "#9b7282",
            borderColor: "#fbc8d8", borderWidth: 1,
            titleFont: { family: "Nunito,sans-serif", weight: "700" },
            bodyFont: { family: "Nunito,sans-serif" },
            padding: 10, cornerRadius: 10,
            callbacks: { label: ctx => ` ${Math.round(ctx.raw)}% goals met` }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#b88fa0", font: { family: "Nunito,sans-serif", size: 10 }, maxTicksLimit: 7 }, border: { display: false } },
          y: { grid: { color: "#fde8ef" }, ticks: { color: "#b88fa0", font: { family: "Nunito,sans-serif", size: 11 }, callback: v => v + "%" }, border: { display: false }, min: 0, max: 100 }
        }
      }
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
};

// ── Steps Chart ────────────────────────────────────────────────────────
const StepsChart = () => {
  const canvasRef = React.useRef(null);
  const chartRef = React.useRef(null);

  React.useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext("2d");

    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Steps",
            data: [11200, 14800, 9400, 16200, 13700, 18100, 8600],
            backgroundColor: (c) => c.raw >= 15000 ? "#d4547e" : "#fbc8d8",
            borderRadius: 8,
            borderSkipped: false,
          },
          {
            label: "Goal",
            data: Array(7).fill(15000),
            type: "line",
            borderColor: "rgba(212,84,126,0.45)",
            borderWidth: 2,
            borderDash: [6, 4],
            pointRadius: 0,
            fill: false,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#fff", titleColor: "#4a2535", bodyColor: "#9b7282",
            borderColor: "#fbc8d8", borderWidth: 1,
            titleFont: { family: "Nunito,sans-serif", weight: "700" },
            bodyFont: { family: "Nunito,sans-serif" },
            padding: 10, cornerRadius: 10,
            callbacks: { label: c => c.datasetIndex === 0 ? ` ${c.raw.toLocaleString()} steps` : " Goal: 15,000" }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#b88fa0", font: { family: "Nunito,sans-serif", size: 11 } }, border: { display: false } },
          y: { grid: { color: "#fde8ef" }, ticks: { color: "#b88fa0", font: { family: "Nunito,sans-serif", size: 11 }, callback: v => (v/1000).toFixed(0)+"k" }, border: { display: false } }
        }
      }
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, []);

  return <canvas ref={canvasRef} />;
};

// ── ChartsPanel ────────────────────────────────────────────────────────
const ChartsPanel = () => (
  <div style={cpStyles.wrapper}>
    <div style={cpStyles.card}>
      <div style={cpStyles.title}>🏃‍♀️ Weekly Steps</div>
      <div style={cpStyles.sub}>Goal: 15,000/day — deep pink = goal reached</div>
      <div style={{ height: 145, marginTop: 10 }}><StepsChart /></div>
    </div>

    <div style={cpStyles.card}>
      <div style={cpStyles.title}>🎯 Daily Goal Completion</div>
      <div style={cpStyles.sub}>% of daily goals met — last 14 days</div>
      <div style={{ height: 145, marginTop: 10 }}><DailyGoalsChart /></div>
    </div>

    <div style={cpStyles.card}>
      <div style={cpStyles.title}>💪 Habit History</div>
      <div style={cpStyles.sub}>Last 16 weeks — darker = more habits completed</div>
      <div style={{ marginTop: 10 }}><HabitHeatmap /></div>
    </div>
  </div>
);

const cpStyles = {
  wrapper: { display: "flex", flexDirection: "column", gap: 16 },
  card: { background: "#fff", borderRadius: 20, padding: "18px 20px", boxShadow: "0 4px 24px rgba(180,80,110,0.08)" },
  title: { fontSize: 15, fontWeight: 700, color: "#4a2535", fontFamily: "'Cormorant Garamond',serif" },
  sub: { fontSize: 11, color: "#b88fa0", fontFamily: "'Nunito',sans-serif", marginTop: 2 },
};

Object.assign(window, { ChartsPanel });
