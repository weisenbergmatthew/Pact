import { useState } from "react";
import { motion } from "framer-motion";
import type { Config } from "../App";
import { METRICS, STANDINGS, TEAM, type Standing } from "../data";
import { Avatar, CountUp } from "../ui";
import { IcArrowDown, IcArrowUp, METRIC_ICON } from "../icons";

const MEDAL = ["#ffd86b", "#cdd3da", "#e0995e"]; // gold / silver / bronze

export function Standings({ config }: { config: Config }) {
  const [tab, setTab] = useState<"cycle" | "all">("cycle");

  return (
    <div className="screen">
      <div style={{ paddingTop: 8, marginBottom: 16 }}>
        <div className="eyebrow">{TEAM.name} · {TEAM.members} teammates</div>
        <h1 className="section-title" style={{ fontSize: 27, marginTop: 6 }}>Standings</h1>
      </div>

      {/* team payout banner */}
      <div className="card card-pad" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: "var(--dim)", fontSize: 13, fontWeight: 600 }}>Paid out at {TEAM.name.split(" ")[0]} this quarter</div>
          <div className="stat-huge tnum" style={{ fontSize: 32, marginTop: 5, color: "var(--acc)" }}>
            <CountUp to={TEAM.totalPaid} prefix="$" dur={1400} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 44 }}>
          {[14, 22, 18, 30, 26, 38].map((h, i) => (
            <motion.div key={i} initial={{ height: 0 }} animate={{ height: h }} transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ width: 6, borderRadius: 3, background: i === 5 ? "var(--acc)" : "rgba(255,255,255,0.14)" }} />
          ))}
        </div>
      </div>

      {/* toggle */}
      <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 13, padding: 4, border: "1px solid var(--line)", marginTop: 16 }}>
        {([["cycle", "This week"], ["all", "All time"]] as const).map(([id, label]) => {
          const sel = tab === id;
          return (
            <button key={id} onClick={() => setTab(id)} style={{ flex: 1, position: "relative", height: 40, borderRadius: 10, fontWeight: 700, fontSize: 14, color: sel ? "var(--acc-ink)" : "var(--dim)" }}>
              {sel && <motion.div layoutId="stand-toggle" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} style={{ position: "absolute", inset: 0, background: "var(--acc)", borderRadius: 10 }} />}
              <span style={{ position: "relative" }}>{label}</span>
            </button>
          );
        })}
      </div>

      {/* list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 16 }}>
        {STANDINGS.map((s, i) => (
          <Row key={s.rank} s={s} index={i} myMetric={config.metric} />
        ))}
      </div>

      <div style={{ textAlign: "center", color: "var(--faint)", fontSize: 12.5, marginTop: 20 }}>
        Resets every Monday · top mover earns a $25 pact bonus
      </div>
    </div>
  );
}

function Row({ s, index, myMetric }: { s: Standing; index: number; myMetric: Standing["metric"] }) {
  const metric = METRICS[s.you ? myMetric : s.metric];
  const Icon = METRIC_ICON[s.you ? myMetric : s.metric];
  const medal = s.rank <= 3 ? MEDAL[s.rank - 1] : null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 13,
        padding: "12px 14px",
        borderRadius: 18,
        background: s.you ? "var(--acc-soft)" : "var(--card-solid)",
        border: `1px solid ${s.you ? "rgba(43,227,164,0.3)" : "var(--line)"}`,
      }}
    >
      <div className="tnum" style={{ width: 24, textAlign: "center", fontWeight: 800, fontSize: 16, letterSpacing: "-0.03em", color: medal ?? "var(--faint)" }}>
        {s.rank}
      </div>
      <Avatar initials={s.initials} size={42} ring={s.you} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>{s.you ? "You" : s.name}</span>
          {s.you && <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: "0.08em", color: "var(--acc-ink)", background: "var(--acc)", padding: "2px 6px", borderRadius: 5 }}>YOU</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--faint)", fontSize: 12.5, marginTop: 2 }}>
          <span style={{ display: "flex", color: "var(--dim)" }}><Icon size={13} /></span>
          {metric.name} · {s.streak} pacts kept
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div className="tnum" style={{ fontWeight: 800, fontSize: 16, letterSpacing: "-0.03em" }}>{s.points.toLocaleString()}</div>
        <Delta d={s.delta} />
      </div>
    </motion.div>
  );
}

function Delta({ d }: { d: number }) {
  if (d === 0) return <div style={{ color: "var(--faint)", fontSize: 11.5, marginTop: 1 }}>—</div>;
  const up = d > 0;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 2, fontSize: 11.5, fontWeight: 700, color: up ? "var(--acc)" : "var(--rose)", marginTop: 1 }}>
      {up ? <IcArrowUp size={11} /> : <IcArrowDown size={11} />}
      {Math.abs(d)}
    </div>
  );
}
