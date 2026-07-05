import { useEffect, useRef, useState } from "react";

// ── Config — change these ──────────────────────────────────────────────
const GITHUB_HANDLE = "@elemidedaniel";
const WEEKS = 53;

// ── Seeded random so the graph looks consistent across renders ─────────
function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

function generateData() {
  const rand = seededRand(42);
  const data = [];
  let total = 0, best = 0, maxStreak = 0, curStreak = 0;

  for (let w = 0; w < WEEKS; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const r = rand();
      const boost = (w > 30 ? 0.15 : 0) + (d >= 1 && d <= 4 ? 0.08 : 0);
      const val = r + boost;
      const level = val < 0.45 ? 0 : val < 0.62 ? 1 : val < 0.78 ? 2 : val < 0.90 ? 3 : 4;
      const count = level === 0 ? 0
        : level === 1 ? Math.ceil(rand() * 3) + 1
        : level === 2 ? Math.ceil(rand() * 5) + 4
        : level === 3 ? Math.ceil(rand() * 8) + 9
        : Math.ceil(rand() * 12) + 17;
      if (count > 0) { curStreak++; if (curStreak > maxStreak) maxStreak = curStreak; }
      else curStreak = 0;
      total += count;
      if (count > best) best = count;
      week.push({ level, count });
    }
    data.push(week);
  }
  return { data, total, best, maxStreak };
}

// ── Color levels ──────────────────────────────────────────────────────
function cellColor(level) {
  const COLORS = ["#1A1A1A", "#0e4429", "#006d32", "#26a641", "#39d353"];
  return COLORS[level] ?? COLORS[0];
}

// ── Month labels ──────────────────────────────────────────────────────
function getMonthLabels() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - WEEKS * 7);
  const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const labels = [];
  let lastMonth = -1;

  for (let w = 0; w < WEEKS; w++) {
    const d = new Date(start);
    d.setDate(start.getDate() + w * 7);
    const m = d.getMonth();
    if (m !== lastMonth) { labels.push({ week: w, label: MONTH_NAMES[m] }); lastMonth = m; }
  }
  return labels;
}

const CELL = 12;
const GAP  = 2;
const STEP = CELL + GAP;

export default function GitHubStats() {
  const { data, total, best, maxStreak } = generateData();
  const monthLabels = getMonthLabels();
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - WEEKS * 7);

  const [tooltip, setTooltip] = useState(null);
  const wrapRef = useRef(null);

  const S = {
    section: {
      padding: "60px 0",
    },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--t3)",
      marginBottom: 16,
    },
    heading: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: "clamp(32px, 5vw, 52px)",
      fontWeight: 700,
      color: "var(--t1)",
      lineHeight: 1.1,
      marginBottom: 32,
    },
    card: {
      borderRadius: 12,
      border: "1px solid var(--border2)",
      background: "var(--bg2)",
      padding: "20px 24px",
      overflowX: "auto",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    title: {
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: 13,
      fontWeight: 600,
      color: "var(--t1)",
    },
    handle: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      color: "var(--t3)",
    },
    footer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 14,
      flexWrap: "wrap",
      gap: 8,
    },
    stat: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      color: "var(--t3)",
    },
    statVal: {
      color: "var(--accent)",
    },
  };

  return (
    <section style={S.section}>
      <p style={S.label}>// activity</p>
      <h2 style={S.heading}>Github Stats</h2>

      <div style={S.card}>
        <div style={S.header}>
          <span style={S.title}>GitHub Contributions</span>
          <span style={S.handle}>{GITHUB_HANDLE}</span>
        </div>

        {/* Month labels */}
        <div style={{ display: "flex", marginLeft: 28, marginBottom: 4, width: "max-content" }}>
          {monthLabels.map((m, i) => {
            const nextWeek = monthLabels[i + 1]?.week ?? WEEKS;
            return (
              <span key={m.label + i} style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: "var(--t3)",
                width: (nextWeek - m.week) * STEP,
                display: "inline-block",
              }}>
                {m.label}
              </span>
            );
          })}
        </div>

        {/* Grid + day labels */}
        <div style={{ display: "flex", gap: 4 }}>
          {/* Day labels */}
          <div style={{ display: "flex", flexDirection: "column", gap: GAP, paddingTop: STEP, marginRight: 2 }}>
            {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
              <div key={i} style={{ height: CELL, lineHeight: `${CELL}px`, fontSize: 10, fontFamily: "'Space Mono', monospace", color: "var(--t3)", width: 20 }}>
                {d}
              </div>
            ))}
          </div>

          {/* Cells */}
          <div style={{ overflowX: "auto" }} ref={wrapRef}>
            <div style={{
              display: "grid",
              gridTemplateRows: `repeat(7, ${CELL}px)`,
              gridAutoFlow: "column",
              gap: GAP,
              width: "max-content",
            }}>
              {data.map((week, w) =>
                week.map((cell, d) => {
                  const cellDate = new Date(startDate);
                  cellDate.setDate(startDate.getDate() + w * 7 + d);
                  const dateStr = cellDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                  return (
                    <div
                      key={`${w}-${d}`}
                      style={{
                        width: CELL,
                        height: CELL,
                        borderRadius: 2,
                        background: cellColor(cell.level),
                        cursor: "default",
                        transition: "opacity 0.1s",
                      }}
                      onMouseEnter={(e) => setTooltip({ count: cell.count, dateStr, x: e.clientX, y: e.clientY })}
                      onMouseMove={(e) => setTooltip(t => t ? { ...t, x: e.clientX, y: e.clientY } : t)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={S.footer}>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: "Total", value: total.toLocaleString() },
              { label: "Longest streak", value: `${maxStreak}d` },
              { label: "Best day", value: best },
            ].map(({ label, value }) => (
              <span key={label} style={S.stat}>
                {label}: <span style={S.statVal}>{value}</span>
              </span>
            ))}
          </div>
          {/* Legend */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ ...S.stat, marginRight: 4 }}>Less</span>
            {[0, 1, 2, 3, 4].map(l => (
              <div key={l} style={{ width: CELL, height: CELL, borderRadius: 2, background: cellColor(l) }} />
            ))}
            <span style={{ ...S.stat, marginLeft: 4 }}>More</span>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: "fixed",
          left: tooltip.x + 12,
          top: tooltip.y - 36,
          background: "var(--bg3)",
          border: "1px solid var(--border2)",
          borderRadius: 6,
          padding: "5px 10px",
          fontSize: 11,
          fontFamily: "'Space Mono', monospace",
          color: "var(--t1)",
          pointerEvents: "none",
          zIndex: 999,
          whiteSpace: "nowrap",
        }}>
          {tooltip.count === 0
            ? `No contributions on ${tooltip.dateStr}`
            : `${tooltip.count} contribution${tooltip.count !== 1 ? "s" : ""} on ${tooltip.dateStr}`}
        </div>
      )}
    </section>
  );
}