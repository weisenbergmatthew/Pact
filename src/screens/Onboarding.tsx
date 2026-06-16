import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Config } from "../App";
import {
  DEVICES,
  METRICS,
  METRIC_ORDER,
  type Cadence,
  type Device,
  type MetricId,
} from "../data";
import { Glyph, Pressable } from "../ui";
import { PactWordmark } from "../brand";
import { WearableGlyph } from "../brand";
import {
  IcArrowRight,
  IcCheck,
  IcChevron,
  IcLock,
  IcShield,
  METRIC_ICON,
} from "../icons";

const spring = { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const };
const rewardFor = (c: Cadence) => (c === "weekly" ? 25 : 50);

export function Onboarding({ onDone }: { onDone: (c: Config) => void }) {
  const [step, setStep] = useState(0); // 0 welcome, 1 wearable, 2 metric, 3 goal
  const [device, setDevice] = useState<Device | null>(null);
  const [metric, setMetric] = useState<MetricId | null>(null);
  const [goal, setGoal] = useState<number>(0);
  const [cadence, setCadence] = useState<Cadence>("weekly");

  const pickMetric = (id: MetricId) => {
    setMetric(id);
    setGoal(METRICS[id].defaultGoal);
  };

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const finish = () => onDone({ device: device!, metric: metric!, goal, cadence });

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      {step > 0 && (
        <div style={{ padding: "6px 22px 0", display: "flex", alignItems: "center", gap: 14 }}>
          <Pressable onClick={back} style={{ marginLeft: -6, color: "var(--dim)", display: "flex", padding: 6 }}>
            <span style={{ display: "flex", transform: "rotate(180deg)" }}>
              <IcChevron size={22} />
            </span>
          </Pressable>
          <div style={{ flex: 1, display: "flex", gap: 6 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 2,
                  background: i <= step ? "var(--acc)" : "var(--line-2)",
                  transition: "background 0.4s",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="scroll">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={spring}
          >
            {step === 0 && <Welcome onStart={next} />}
            {step === 1 && (
              <WearableStep
                device={device}
                onPick={setDevice}
                onContinue={next}
                onExit={() => setStep(0)}
              />
            )}
            {step === 2 && (
              <MetricStep metric={metric} onPick={pickMetric} onContinue={next} />
            )}
            {step === 3 && metric && (
              <GoalStep
                metric={metric}
                goal={goal}
                setGoal={setGoal}
                cadence={cadence}
                setCadence={setCadence}
                onFinish={finish}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* =============================== Welcome =============================== */

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ minHeight: "calc(100dvh - 120px)", display: "flex", flexDirection: "column", padding: "0 26px 30px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", position: "relative" }}>
        <div style={{ position: "absolute", top: "2%", right: "-26%", width: 320, height: 320, borderRadius: "50%", border: "1px solid rgba(43,227,164,0.16)", boxShadow: "0 0 120px 6px rgba(76,141,255,0.08) inset" }} />
        <div style={{ position: "absolute", top: "14%", right: "-8%", width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(76,141,255,0.12)" }} />

        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
          <PactWordmark size={32} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.06 }}
          style={{ fontSize: 46, lineHeight: 0.98, fontWeight: 800, letterSpacing: "-0.045em", marginTop: 28 }}
        >
          Make a pact<br />with yourself.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.14 }}
          style={{ color: "var(--dim)", fontSize: 17, marginTop: 18, maxWidth: 332 }}
        >
          Set a health goal, keep your pact, and get paid a real monthly bonus —
          funded by your employer, verified by the wearable you already own.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.22 }}
          style={{ marginTop: 38, display: "flex", alignItems: "baseline", gap: 12 }}
        >
          <span className="stat-huge" style={{ fontSize: 72, color: "var(--acc)" }}>$100</span>
          <span style={{ color: "var(--dim)", fontSize: 15, fontWeight: 600, lineHeight: 1.2, maxWidth: 120 }}>
            a month, up for grabs
          </span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 }}>
        <button className="btn btn-acc btn-block" onClick={onStart}>
          Create your account <IcArrowRight size={19} />
        </button>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 7, marginTop: 16, color: "var(--faint)", fontSize: 13 }}>
          <IcShield size={15} />
          Funded by your employer · your data stays private
        </div>
      </motion.div>
    </div>
  );
}

/* =============================== Wearable =============================== */

function WearableStep({
  device,
  onPick,
  onContinue,
  onExit,
}: {
  device: Device | null;
  onPick: (d: Device) => void;
  onContinue: () => void;
  onExit: () => void;
}) {
  const [owns, setOwns] = useState<null | boolean>(device ? true : null);
  const [connecting, setConnecting] = useState<string | null>(null);

  const choose = (d: Device) => {
    if (device?.id === d.id) return;
    setConnecting(d.id);
    setTimeout(() => {
      setConnecting(null);
      onPick(d);
    }, 950);
  };

  // ---- no wearable: required-device exit screen ----
  if (owns === false) {
    return (
      <div className="screen" style={{ paddingTop: 22, paddingBottom: 40, minHeight: "calc(100dvh - 160px)", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ width: 60, height: 60, borderRadius: 18, background: "var(--blue-soft)", border: "1px solid rgba(76,141,255,0.3)", display: "grid", placeItems: "center", color: "var(--blue)" }}>
            <IcWatchPlus />
          </div>
          <h2 style={{ fontSize: 27, fontWeight: 800, letterSpacing: "-0.04em", marginTop: 22, lineHeight: 1.05 }}>
            A wearable is required to play
          </h2>
          <p style={{ color: "var(--dim)", fontSize: 15.5, marginTop: 12, lineHeight: 1.55, maxWidth: 360 }}>
            Pact challenges are verified automatically by your device, so a supported
            wearable is required to participate. Come back once you have one — your
            employer's reward will be waiting.
          </p>

          <div className="eyebrow" style={{ marginTop: 26, marginBottom: 12 }}>Supported wearables</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {DEVICES.map((d) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid var(--line)" }}>
                <span style={{ color: "var(--dim)", display: "flex" }}><WearableGlyph id={d.id} /></span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 28 }}>
          <button className="btn btn-acc btn-block" onClick={() => setOwns(null)}>
            I have one of these
          </button>
          <button className="btn btn-block" style={{ marginTop: 10, background: "transparent", color: "var(--dim)" }} onClick={onExit}>
            Exit for now
          </button>
        </div>
      </div>
    );
  }

  // ---- ownership question ----
  if (owns === null) {
    return (
      <div className="screen" style={{ paddingTop: 22, paddingBottom: 40 }}>
        <StepHead kicker="Step 1 of 3" title="Do you own a wearable?" sub="Pact verifies every challenge automatically through your device. A supported wearable is required to take part." />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
          <Pressable onClick={() => setOwns(true)} style={bigChoice(true)}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.02em" }}>Yes, I have one</div>
              <div style={{ color: "var(--faint)", fontSize: 13.5, marginTop: 2 }}>Connect it and start your first pact</div>
            </div>
            <span style={{ color: "var(--acc)" }}><IcArrowRight size={20} /></span>
          </Pressable>
          <Pressable onClick={() => setOwns(false)} style={bigChoice(false)}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.02em" }}>Not yet</div>
              <div style={{ color: "var(--faint)", fontSize: 13.5, marginTop: 2 }}>See what's supported</div>
            </div>
            <span style={{ color: "var(--faint)" }}><IcChevron size={20} /></span>
          </Pressable>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 26, alignItems: "center" }}>
          <span className="eyebrow" style={{ width: "100%", marginBottom: 4 }}>Works with</span>
          {DEVICES.map((d) => (
            <div key={d.id} style={{ color: "var(--faint)", opacity: 0.7, display: "flex" }}><WearableGlyph id={d.id} /></div>
          ))}
        </div>
      </div>
    );
  }

  // ---- device selection + connect ----
  return (
    <div className="screen" style={{ paddingTop: 22, paddingBottom: 40 }}>
      <StepHead kicker="Step 1 of 3" title="Which wearable do you own?" sub="Pact works with whatever's on your wrist — or finger. Pick yours to connect it." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 24 }}>
        {DEVICES.map((d) => {
          const selected = device?.id === d.id;
          const isConnecting = connecting === d.id;
          return (
            <Pressable
              key={d.id}
              onClick={() => choose(d)}
              style={{
                padding: "18px 16px",
                borderRadius: 20,
                border: `1px solid ${selected ? "var(--acc)" : "var(--line-2)"}`,
                background: selected ? "var(--acc-soft)" : "rgba(255,255,255,0.025)",
                minHeight: 130,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ height: 40, minWidth: 46, padding: "0 11px", borderRadius: 11, background: "rgba(255,255,255,0.06)", border: "1px solid var(--line-2)", display: "grid", placeItems: "center", color: "var(--text)" }}>
                  <WearableGlyph id={d.id} />
                </div>
                {selected && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring} style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--acc)", color: "var(--acc-ink)", display: "grid", placeItems: "center" }}>
                    <IcCheck size={14} />
                  </motion.div>
                )}
                {isConnecting && <Spinner />}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15.5, letterSpacing: "-0.02em" }}>{d.name}</div>
                <div style={{ color: selected ? "var(--acc)" : "var(--faint)", fontSize: 12, marginTop: 2 }}>
                  {isConnecting ? `Connecting via ${d.connect}…` : selected ? `Connected · ${d.connect}` : d.hint}
                </div>
              </div>
            </Pressable>
          );
        })}
      </div>

      <PrivacyNote />
      <FooterCta disabled={!device} label="Continue" onClick={onContinue} />
    </div>
  );
}

const bigChoice = (primary: boolean): React.CSSProperties => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 14,
  padding: "20px 20px",
  borderRadius: 20,
  border: `1px solid ${primary ? "rgba(43,227,164,0.4)" : "var(--line-2)"}`,
  background: primary ? "var(--acc-soft)" : "rgba(255,255,255,0.025)",
});

function IcWatchPlus() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="3.4" />
      <path d="M8.5 6l.6-2.2A1.6 1.6 0 0 1 10.7 2.6h2.6a1.6 1.6 0 0 1 1.6 1.2L15.5 6M8.5 18l.6 2.2a1.6 1.6 0 0 0 1.6 1.2h2.6a1.6 1.6 0 0 0 1.6-1.2l.6-2.2" />
      <path d="M12 9.6v4.8M9.6 12h4.8" />
    </svg>
  );
}

function Spinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      style={{ width: 20, height: 20, borderRadius: "50%", border: "2.5px solid var(--line-3)", borderTopColor: "var(--acc)" }}
    />
  );
}

function PrivacyNote() {
  return (
    <div style={{ marginTop: 22, display: "flex", gap: 12, padding: 16, borderRadius: 18, background: "rgba(255,255,255,0.025)", border: "1px solid var(--line)" }}>
      <div style={{ color: "var(--acc)", flexShrink: 0, marginTop: 1 }}><IcLock size={18} /></div>
      <div style={{ fontSize: 13.5, color: "var(--dim)", lineHeight: 1.5 }}>
        <span style={{ color: "var(--text)", fontWeight: 600 }}>Pact is the neutral layer.</span> We
        only ever see whether you kept a pact — never your raw heart rate, sleep,
        or location. Your employer sees that a payout is owed, nothing more.
      </div>
    </div>
  );
}

/* =============================== Metric =============================== */

function MetricStep({
  metric,
  onPick,
  onContinue,
}: {
  metric: MetricId | null;
  onPick: (id: MetricId) => void;
  onContinue: () => void;
}) {
  return (
    <div className="screen" style={{ paddingTop: 22, paddingBottom: 40 }}>
      <StepHead
        kicker="Step 2 of 3"
        title="Pick what you'll get paid for"
        sub="Choose the one metric that fits your life. You can change it any time — there's no wrong answer."
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 11, marginTop: 24 }}>
        {METRIC_ORDER.map((id) => {
          const m = METRICS[id];
          const Icon = METRIC_ICON[id];
          const sel = metric === id;
          return (
            <Pressable
              key={id}
              onClick={() => onPick(id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 15,
                padding: 15,
                borderRadius: 19,
                border: `1px solid ${sel ? "var(--acc)" : "var(--line-2)"}`,
                background: sel ? "var(--acc-soft)" : "rgba(255,255,255,0.025)",
              }}
            >
              <Glyph active={sel} size={48} radius={15}>
                <Icon size={24} />
              </Glyph>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>{m.name}</div>
                <div style={{ color: "var(--faint)", fontSize: 13, marginTop: 1 }}>{m.tagline}</div>
              </div>
              <Radio on={sel} />
            </Pressable>
          );
        })}
      </div>
      <FooterCta disabled={!metric} label="Continue" onClick={onContinue} />
    </div>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${on ? "var(--acc)" : "var(--line-3)"}`, display: "grid", placeItems: "center", flexShrink: 0 }}>
      {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring} style={{ width: 11, height: 11, borderRadius: "50%", background: "var(--acc)" }} />}
    </div>
  );
}

/* =============================== Goal =============================== */

function GoalStep({
  metric,
  goal,
  setGoal,
  cadence,
  setCadence,
  onFinish,
}: {
  metric: MetricId;
  goal: number;
  setGoal: (n: number) => void;
  cadence: Cadence;
  setCadence: (c: Cadence) => void;
  onFinish: () => void;
}) {
  const m = METRICS[metric];
  const Icon = METRIC_ICON[metric];
  const reward = rewardFor(cadence);
  const monthly = cadence === "weekly" ? reward * 4 : reward * 2;

  return (
    <div className="screen" style={{ paddingTop: 22, paddingBottom: 40 }}>
      <StepHead kicker="Step 3 of 3" title="Set your goal" sub="Start where you are — you can always raise the bar later." />

      <div style={{ display: "flex", alignItems: "center", gap: 13, marginTop: 22 }}>
        <Glyph active size={46} radius={14}><Icon size={23} /></Glyph>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16.5, letterSpacing: "-0.02em" }}>{m.name}</div>
          <div style={{ color: "var(--faint)", fontSize: 13 }}>{m.blurb}</div>
        </div>
      </div>

      <div className="eyebrow" style={{ marginTop: 30, marginBottom: 12 }}>Daily target</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {m.goalOptions.map((g) => {
          const sel = goal === g;
          return (
            <Pressable
              key={g}
              onClick={() => setGoal(g)}
              style={{
                padding: "16px 14px",
                borderRadius: 16,
                textAlign: "center",
                border: `1px solid ${sel ? "var(--acc)" : "var(--line-2)"}`,
                background: sel ? "var(--acc-soft)" : "rgba(255,255,255,0.025)",
              }}
            >
              <div className="tnum" style={{ fontWeight: 800, fontSize: 22, letterSpacing: "-0.03em", color: sel ? "var(--acc)" : "var(--text)" }}>
                {goalLabel(metric, g)}
              </div>
              <div style={{ color: "var(--faint)", fontSize: 11.5, marginTop: 2 }}>{goalUnit(metric)}</div>
            </Pressable>
          );
        })}
      </div>

      <div className="eyebrow" style={{ marginTop: 26, marginBottom: 12 }}>Payout cadence</div>
      <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: 4, border: "1px solid var(--line)" }}>
        {(["weekly", "biweekly"] as Cadence[]).map((c) => {
          const sel = cadence === c;
          return (
            <button key={c} onClick={() => setCadence(c)} style={{ flex: 1, position: "relative", height: 44, borderRadius: 11, fontWeight: 700, fontSize: 14.5, color: sel ? "var(--acc-ink)" : "var(--dim)" }}>
              {sel && <motion.div layoutId="cad" transition={spring} style={{ position: "absolute", inset: 0, background: "var(--acc)", borderRadius: 11 }} />}
              <span style={{ position: "relative" }}>{c === "weekly" ? "Weekly" : "Bi-weekly"}</span>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 26, padding: 22, borderRadius: 22, background: "linear-gradient(150deg, rgba(76,141,255,0.16), rgba(43,227,164,0.1))", border: "1px solid rgba(43,227,164,0.22)" }}>
        <div className="eyebrow" style={{ color: "rgba(43,227,164,0.8)" }}>Your reward</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 8 }}>
          <span className="stat-huge tnum" style={{ fontSize: 46, color: "var(--acc)" }}>${reward}</span>
          <span style={{ color: "var(--dim)", fontWeight: 600 }}>
            every {cadence === "weekly" ? "week" : "two weeks"} you keep your pact
          </span>
        </div>
        <div style={{ marginTop: 10, color: "var(--dim)", fontSize: 13.5 }}>
          That's up to <span style={{ color: "var(--text)", fontWeight: 700 }}>${monthly}/month</span> — straight from your employer.
        </div>
      </div>

      <FooterCta label="Make my first pact" onClick={onFinish} />
    </div>
  );
}

function goalLabel(metric: MetricId, g: number): string {
  if (metric === "steps") return g.toLocaleString();
  if (metric === "sleep") return `±${g}`;
  if (metric === "hrv") return `+${g}`;
  return String(g);
}
function goalUnit(metric: MetricId): string {
  switch (metric) {
    case "steps": return "steps / day";
    case "sleep": return "min of schedule";
    case "zone2": return "minutes / day";
    case "hrv": return "ms over baseline";
    case "activedays": return "days / week";
  }
}

/* =============================== shared =============================== */

function StepHead({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div>
      <div className="eyebrow" style={{ color: "var(--acc)" }}>{kicker}</div>
      <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em", marginTop: 10, lineHeight: 1.05 }}>{title}</h2>
      <p style={{ color: "var(--dim)", fontSize: 15, marginTop: 10, maxWidth: 350 }}>{sub}</p>
    </div>
  );
}

function FooterCta({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button className="btn btn-acc btn-block" style={{ marginTop: 30 }} onClick={onClick} disabled={disabled}>
      {label} <IcArrowRight size={19} />
    </button>
  );
}
