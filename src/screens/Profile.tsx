import { useState } from "react";
import { motion } from "framer-motion";
import type { Config } from "../App";
import {
  LIFETIME,
  METRICS,
  METRIC_ORDER,
  USER,
  type Cadence,
  type MetricId,
} from "../data";
import { Avatar, Glyph, Pressable } from "../ui";
import { WearableGlyph } from "../brand";
import { Sheet } from "../Sheet";
import {
  IcBank,
  IcBell,
  IcChevron,
  IcHelp,
  IcLock,
  IcLogout,
  IcShield,
  METRIC_ICON,
} from "../icons";

export function Profile({
  config,
  onChange,
}: {
  config: Config;
  onChange: (c: Config) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [notif, setNotif] = useState(true);
  const m = METRICS[config.metric];
  const Icon = METRIC_ICON[config.metric];
  const reward = config.cadence === "weekly" ? 25 : 50;

  return (
    <div className="screen">
      {/* identity */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 14, marginBottom: 24 }}>
        <Avatar initials={USER.initials} size={62} />
        <div>
          <div style={{ fontWeight: 800, fontSize: 23, letterSpacing: "-0.03em" }}>{USER.name}</div>
          <div style={{ color: "var(--dim)", fontSize: 14 }}>{USER.company}</div>
          <div style={{ color: "var(--faint)", fontSize: 12.5, marginTop: 1 }}>Member since {USER.joined}</div>
        </div>
      </div>

      {/* lifetime stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Stat big value={`$${LIFETIME.earned}`} label="Earned all-time" accent />
        <Stat big value={String(LIFETIME.goalsHit)} label="Pacts kept" />
        <Stat big value={`${LIFETIME.longestStreak}`} label="Longest pact streak" />
        <Stat big value={String(LIFETIME.weeksActive)} label="Weeks active" />
      </div>

      {/* current program */}
      <SectionLabel>Your program</SectionLabel>
      <div className="card card-pad">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Glyph active size={48} radius={15}><Icon size={23} /></Glyph>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>{m.name}</div>
            <div style={{ color: "var(--faint)", fontSize: 13 }}>
              {m.dayGoalLabel(config.goal)} · {config.cadence === "weekly" ? "weekly" : "bi-weekly"}
            </div>
          </div>
          <Pressable onClick={() => setEditing(true)} className="chip chip-acc" style={{ height: 34, paddingInline: 14 }}>
            Edit
          </Pressable>
        </div>
        <div className="divider" style={{ margin: "16px 0" }} />
        <div className="row between">
          <span style={{ color: "var(--dim)", fontSize: 14 }}>Reward when you hit it</span>
          <span className="tnum" style={{ fontWeight: 800, fontSize: 16, color: "var(--acc)" }}>
            ${reward} / {config.cadence === "weekly" ? "wk" : "cycle"}
          </span>
        </div>
      </div>

      {/* device */}
      <SectionLabel>Connected device</SectionLabel>
      <div className="card card-pad row between">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 52, height: 46, borderRadius: 14, background: "rgba(255,255,255,0.05)", border: "1px solid var(--line-2)", display: "grid", placeItems: "center", color: "var(--text)" }}>
            <WearableGlyph id={config.device.id} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15.5 }}>{config.device.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--acc)", fontSize: 12.5, marginTop: 1 }}>
              <span className="chip-dot" /> Connected · {config.device.connect} · synced 2m ago
            </div>
          </div>
        </div>
        <span style={{ color: "var(--faint)" }}><IcChevron size={20} /></span>
      </div>

      {/* privacy */}
      <SectionLabel>Privacy & data</SectionLabel>
      <div className="card card-pad" style={{ display: "flex", gap: 14 }}>
        <div style={{ color: "var(--acc)", flexShrink: 0 }}><IcShield size={22} /></div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Your data stays yours</div>
          <div style={{ color: "var(--dim)", fontSize: 13.5, marginTop: 5, lineHeight: 1.5 }}>
            {USER.company} sees that a payout is owed — never your heart rate,
            sleep, or any raw health data. Pact is the neutral layer in
            between, and that never changes.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--faint)", fontSize: 12, marginTop: 10 }}>
            <IcLock size={13} /> End-to-end encrypted · SOC 2 Type II
          </div>
        </div>
      </div>

      {/* settings */}
      <SectionLabel>Settings</SectionLabel>
      <div className="card" style={{ overflow: "hidden" }}>
        <SettingRow icon={<IcBell size={19} />} label="Notifications" right={<Toggle on={notif} onClick={() => setNotif((v) => !v)} />} />
        <Line />
        <SettingRow icon={<IcBank size={19} />} label="Payout method" value="Chase ···· 4291" chevron />
        <Line />
        <SettingRow icon={<IcHelp size={19} />} label="Help & support" chevron />
        <Line />
        <SettingRow icon={<IcLogout size={19} />} label="Sign out" danger />
      </div>

      <div style={{ textAlign: "center", color: "var(--faint)", fontSize: 12, marginTop: 22, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.04em" }}>
PACT · v1.0.0
      </div>

      <EditSheet open={editing} onClose={() => setEditing(false)} config={config} onSave={(c) => { onChange(c); setEditing(false); }} />
    </div>
  );
}

/* ------------------------------- bits ------------------------------- */

function Stat({ value, label, accent, big }: { value: string; label: string; accent?: boolean; big?: boolean }) {
  return (
    <div className="card" style={{ padding: "16px 16px" }}>
      <div className="tnum" style={{ fontWeight: 800, fontSize: big ? 26 : 22, letterSpacing: "-0.03em", color: accent ? "var(--acc)" : "var(--text)" }}>{value}</div>
      <div style={{ color: "var(--faint)", fontSize: 12.5, marginTop: 3 }}>{label}</div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow" style={{ margin: "26px 2px 12px" }}>{children}</div>;
}

function Line() {
  return <div className="divider" style={{ marginLeft: 58 }} />;
}

function SettingRow({ icon, label, value, right, chevron, danger }: {
  icon: React.ReactNode; label: string; value?: string; right?: React.ReactNode; chevron?: boolean; danger?: boolean;
}) {
  return (
    <Pressable className="row" style={{ padding: "15px 18px", gap: 14 }} scale={0.99}>
      <span style={{ color: danger ? "var(--rose)" : "var(--dim)", display: "flex" }}>{icon}</span>
      <span style={{ flex: 1, fontWeight: 600, fontSize: 15, color: danger ? "var(--rose)" : "var(--text)" }}>{label}</span>
      {value && <span style={{ color: "var(--faint)", fontSize: 13.5 }}>{value}</span>}
      {right}
      {chevron && <span style={{ color: "var(--faint)" }}><IcChevron size={18} /></span>}
    </Pressable>
  );
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ width: 46, height: 28, borderRadius: 999, background: on ? "var(--acc)" : "rgba(255,255,255,0.12)", padding: 3, display: "flex", justifyContent: on ? "flex-end" : "flex-start", transition: "background 0.25s" }}>
      <motion.div layout transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }} style={{ width: 22, height: 22, borderRadius: "50%", background: on ? "var(--acc-ink)" : "#fff" }} />
    </button>
  );
}

/* ------------------------------ edit sheet ------------------------------ */

function EditSheet({ open, onClose, config, onSave }: {
  open: boolean; onClose: () => void; config: Config; onSave: (c: Config) => void;
}) {
  const [metric, setMetric] = useState<MetricId>(config.metric);
  const [goal, setGoal] = useState<number>(config.goal);
  const [cadence, setCadence] = useState<Cadence>(config.cadence);
  const m = METRICS[metric];
  const reward = cadence === "weekly" ? 25 : 50;

  const pick = (id: MetricId) => {
    setMetric(id);
    if (!METRICS[id].goalOptions.includes(goal)) setGoal(METRICS[id].defaultGoal);
  };

  return (
    <Sheet open={open} onClose={onClose} title="Edit your program">
      <div className="eyebrow" style={{ marginBottom: 11 }}>Metric</div>
      <div style={{ display: "flex", gap: 9, overflowX: "auto", paddingBottom: 4, margin: "0 -22px", padding: "0 22px 4px" }}>
        {METRIC_ORDER.map((id) => {
          const Icon = METRIC_ICON[id];
          const sel = metric === id;
          return (
            <Pressable key={id} onClick={() => pick(id)} style={{ flexShrink: 0, width: 92, padding: "14px 10px", borderRadius: 16, textAlign: "center", border: `1px solid ${sel ? "var(--acc)" : "var(--line-2)"}`, background: sel ? "var(--acc-soft)" : "rgba(255,255,255,0.025)" }}>
              <div style={{ display: "grid", placeItems: "center", color: sel ? "var(--acc)" : "var(--dim)", marginBottom: 8 }}><Icon size={22} /></div>
              <div style={{ fontSize: 11.5, fontWeight: 600, lineHeight: 1.15, color: sel ? "var(--text)" : "var(--dim)" }}>{METRICS[id].name}</div>
            </Pressable>
          );
        })}
      </div>

      <div className="eyebrow" style={{ margin: "22px 0 11px" }}>Daily target</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
        {m.goalOptions.map((g) => {
          const sel = goal === g;
          return (
            <Pressable key={g} onClick={() => setGoal(g)} style={{ padding: "13px", borderRadius: 14, textAlign: "center", border: `1px solid ${sel ? "var(--acc)" : "var(--line-2)"}`, background: sel ? "var(--acc-soft)" : "rgba(255,255,255,0.025)" }}>
              <span className="tnum" style={{ fontWeight: 800, fontSize: 18, color: sel ? "var(--acc)" : "var(--text)" }}>{m.dayGoalLabel(g)}</span>
            </Pressable>
          );
        })}
      </div>

      <div className="eyebrow" style={{ margin: "22px 0 11px" }}>Cadence</div>
      <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 13, padding: 4, border: "1px solid var(--line)" }}>
        {(["weekly", "biweekly"] as Cadence[]).map((c) => {
          const sel = cadence === c;
          return (
            <button key={c} onClick={() => setCadence(c)} style={{ flex: 1, position: "relative", height: 42, borderRadius: 10, fontWeight: 700, fontSize: 14, color: sel ? "var(--acc-ink)" : "var(--dim)" }}>
              {sel && <motion.div layoutId="edit-cad" transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} style={{ position: "absolute", inset: 0, background: "var(--acc)", borderRadius: 10 }} />}
              <span style={{ position: "relative" }}>{c === "weekly" ? "Weekly" : "Bi-weekly"}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 20, color: "var(--dim)", fontSize: 14 }}>
        <span>New reward</span>
        <span className="tnum" style={{ fontWeight: 800, fontSize: 17, color: "var(--acc)" }}>${reward} / {cadence === "weekly" ? "wk" : "cycle"}</span>
      </div>

      <button className="btn btn-acc btn-block" style={{ marginTop: 18 }} onClick={() => onSave({ ...config, metric, goal, cadence })}>
        Save changes
      </button>
    </Sheet>
  );
}
