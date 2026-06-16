import { useState } from "react";
import { motion } from "framer-motion";
import type { Config } from "../App";
import { USER } from "../data";
import { buildMetricView, barHeight, type DayCell } from "../metricEngine";
import { CountUp, ProgressRing, Avatar, Pressable } from "../ui";
import { Confetti } from "../Confetti";
import {
  IcArrowRight,
  IcCheck,
  IcFlame,
  IcSync,
  METRIC_ICON,
} from "../icons";

export function Today({
  config,
  onGoStandings,
}: {
  config: Config;
  onGoStandings: () => void;
}) {
  const reward = config.cadence === "weekly" ? 25 : 50;
  const v = buildMetricView(config.metric, config.goal, config.cadence, reward);
  const Icon = METRIC_ICON[config.metric];

  // The week starts one qualifying day short; a sync completes the pact.
  const [completed, setCompleted] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const achieved = completed ? Math.min(v.earnTarget, v.achieved + 1) : v.achieved;
  const earned = achieved >= v.earnTarget;
  const needed = Math.max(0, v.earnTarget - achieved);
  const behind = !earned && needed > v.daysLeft;
  const ringPct = completed ? 1 : v.ringPct;
  const days = completed ? completeNextDay(v.days) : v.days;
  const pactsKept = 9 + (completed ? 1 : 0);

  const sync = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      if (!completed) {
        setCompleted(true);
        setConfetti(true);
      }
    }, 1200);
  };

  return (
    <div className="screen">
      {/* header */}
      <div className="row between" style={{ paddingTop: 8, marginBottom: 22 }}>
        <div>
          <div className="h-greet">{greeting()},</div>
          <div className="h-name">{USER.first}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Pressable onClick={sync} className="chip" style={{ paddingLeft: 10 }}>
            {syncing ? (
              <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} style={{ display: "flex" }}>
                <IcSync size={13} />
              </motion.span>
            ) : (
              <span className="chip-dot" />
            )}
            {syncing ? "Syncing…" : completed ? "Synced just now" : "Synced 2m ago"}
          </Pressable>
          <Avatar initials={USER.initials} size={40} />
        </div>
      </div>

      {/* hero */}
      <div className="card" style={{ padding: "24px 20px 22px", overflow: "hidden" }}>
        {confetti && <Confetti />}
        <div className="row between" style={{ marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "var(--acc)", display: "flex" }}><Icon size={19} /></span>
            <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>{v.metric.name}</span>
          </div>
          <span className="chip">
            {cadenceLabel(config.cadence)} · {v.daysLeft}d left
          </span>
        </div>

        <div style={{ display: "grid", placeItems: "center", padding: "14px 0 6px" }}>
          <ProgressRing pct={ringPct} size={234} stroke={17}>
            <div style={{ textAlign: "center" }}>
              <div className="stat-huge" style={{ fontSize: heroSize(v.heroValue) }}>
                {numericHero(v.heroValue) ? (
                  <CountUp to={Number(v.heroValue.replace(/[^0-9.-]/g, ""))} dur={1300} />
                ) : (
                  v.heroValue
                )}
              </div>
              <div style={{ color: "var(--dim)", fontWeight: 600, fontSize: 14, marginTop: 6 }}>{v.heroUnit}</div>
              <div style={{ color: "var(--faint)", fontSize: 12.5, marginTop: 2 }}>{v.heroSub}</div>
            </div>
          </ProgressRing>
        </div>

        {/* pact status banner */}
        <motion.div
          key={earned ? "kept" : behind ? "risk" : "keep"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: 6,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "13px 16px",
            borderRadius: 16,
            background: earned ? "var(--acc)" : behind ? "rgba(255,179,71,0.12)" : "var(--acc-soft)",
            color: earned ? "var(--acc-ink)" : behind ? "var(--warn)" : "var(--acc)",
          }}
        >
          {earned ? (
            <>
              <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: "50%", background: "rgba(3,21,13,0.18)", flexShrink: 0 }}>
                <IcCheck size={15} />
              </span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>Pact kept — ${reward} earned this {cadenceUnit(config.cadence)}</div>
                <div style={{ fontSize: 12.5, fontWeight: 600, opacity: 0.8 }}>That's {pactsKept} pacts kept in a row. 🔥</div>
              </div>
            </>
          ) : (
            <>
              <span style={{ flexShrink: 0, display: "flex" }}><IcFlame size={20} /></span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  {behind ? "Your pact's slipping" : "Keep your pact this week"}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, opacity: 0.85 }}>
                  {needed} more qualifying day{needed === 1 ? "" : "s"} to lock in ${reward}
                  {behind ? ` · only ${v.daysLeft} left` : ""}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* cycle progress + bars */}
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <div className="row between">
          <div>
            <div className="eyebrow">This {cadenceUnit(config.cadence)}</div>
            <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.03em", marginTop: 5 }}>
              <span style={{ color: earned ? "var(--acc)" : "var(--text)" }}>{achieved}</span>
              <span style={{ color: "var(--faint)" }}> / {v.earnTarget}</span>{" "}
              <span style={{ color: "var(--dim)", fontWeight: 600, fontSize: 14 }}>qualifying days</span>
            </div>
          </div>
          {v.isBinary ? null : <span className="chip">{v.chipGoal}</span>}
        </div>
        <Bars days={days} goalLine={v.goalLineFrac} />
      </div>

      {/* mini stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
        <MiniStat
          icon={<IcFlame size={16} />}
          value={<CountUp to={pactsKept} dur={900} />}
          label="pacts kept"
          accent
        />
        <MiniStat
          value={<><CountUp to={Math.round(ringPct * 100)} dur={1000} />%</>}
          label={v.isBinary ? "of weekly goal" : "of today's goal"}
        />
        <MiniStat value={<>${reward}</>} label={`per ${cadenceUnit(config.cadence)}`} />
      </div>

      {/* standings teaser */}
      <Pressable onClick={onGoStandings} className="card card-pad" style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ display: "flex" }}>
          {["DP", "AR", "MS"].map((i, n) => (
            <div key={i} style={{ marginLeft: n ? -12 : 0, borderRadius: "50%", boxShadow: "0 0 0 2px var(--card-solid)" }}>
              <Avatar initials={i} size={34} />
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>
            You're <span style={{ color: "var(--acc)" }}>#4</span> of 28 at {USER.company.split(" ")[0]}
          </div>
          <div style={{ color: "var(--faint)", fontSize: 13 }}>Up 2 spots this week — see the standings</div>
        </div>
        <span style={{ color: "var(--faint)" }}><IcArrowRight size={20} /></span>
      </Pressable>
    </div>
  );
}

/* ------------------------------- bars ------------------------------- */

function Bars({ days, goalLine }: { days: DayCell[]; goalLine: number | null }) {
  return (
    <div style={{ position: "relative", marginTop: 18 }}>
      {goalLine !== null && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: `calc(22px + ${goalLine} * 104px)`,
            borderTop: "1.5px dashed var(--line-3)",
            zIndex: 1,
          }}
        >
          <span style={{ position: "absolute", right: 0, top: -8, fontSize: 9.5, color: "var(--faint)", background: "var(--card-solid)", padding: "0 4px", fontFamily: "JetBrains Mono, monospace" }}>GOAL</span>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8, alignItems: "end", height: 104 }}>
        {days.map((d, i) => {
          const h = d.future ? 0 : barHeight(d.perf);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
              <div style={{ width: "100%", maxWidth: 26, height: "100%", display: "flex", alignItems: "flex-end", borderRadius: 7, background: d.future ? "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 4px, transparent 4px 8px)" : "rgba(255,255,255,0.05)" }}>
                {!d.future && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(h, 6)}%` }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      width: "100%",
                      borderRadius: 7,
                      background: d.qualifies ? "var(--acc)" : "rgba(255,255,255,0.18)",
                      boxShadow: d.qualifies ? "0 0 14px -2px rgba(43,227,164,0.4)" : "none",
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8, marginTop: 8 }}>
        {days.map((d, i) => (
          <div key={i} style={{ textAlign: "center", fontSize: 11, fontWeight: 600, color: d.today ? "var(--acc)" : "var(--faint)" }}>
            {d.label[0]}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- mini stat ----------------------------- */

function MiniStat({
  value,
  label,
  icon,
  accent,
}: {
  value: React.ReactNode;
  label: string;
  icon?: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div className="card" style={{ padding: "15px 13px" }}>
      {icon && <div style={{ color: accent ? "var(--acc)" : "var(--dim)", marginBottom: 7 }}>{icon}</div>}
      <div className="tnum" style={{ fontWeight: 800, fontSize: 23, letterSpacing: "-0.03em", color: accent ? "var(--acc)" : "var(--text)" }}>{value}</div>
      <div style={{ color: "var(--faint)", fontSize: 11.5, marginTop: 2, lineHeight: 1.2 }}>{label}</div>
    </div>
  );
}

/* ------------------------------- utils ------------------------------- */

/** mark the first upcoming day as a freshly-synced qualifying day */
function completeNextDay(days: DayCell[]): DayCell[] {
  let done = false;
  return days.map((d) => {
    if (!done && d.future) {
      done = true;
      return { ...d, future: false, qualifies: true, perf: 1.08, value: 1 };
    }
    return d;
  });
}

function greeting() {
  return "Good morning"; // fixed time-of-day for the demo (status bar reads 9:41)
}
function cadenceLabel(c: string) {
  return c === "weekly" ? "This week" : "This cycle";
}
function cadenceUnit(c: string) {
  return c === "weekly" ? "week" : "cycle";
}
function numericHero(s: string) {
  return /\d/.test(s) && !/Active|Rest/.test(s);
}
function heroSize(s: string) {
  const digits = s.replace(/[^0-9]/g, "").length;
  if (digits >= 5) return 52;
  if (digits >= 3) return 60;
  return 64;
}
