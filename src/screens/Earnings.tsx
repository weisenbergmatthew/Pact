import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  EARN_BY_MONTH,
  LIFETIME,
  METRICS,
  PAYOUTS,
} from "../data";
import { CountUp, Glyph } from "../ui";
import { IcArrowUp, IcBank, IcCheck, METRIC_ICON } from "../icons";

export function Earnings() {
  const [cashedOut, setCashedOut] = useState(false);
  const max = Math.max(...EARN_BY_MONTH.map((m) => m.v));

  return (
    <div className="screen">
      <div style={{ paddingTop: 8, marginBottom: 18 }}>
        <div className="eyebrow">Your money</div>
        <h1 className="section-title" style={{ fontSize: 27, marginTop: 6 }}>Earnings</h1>
      </div>

      {/* hero total */}
      <div className="card" style={{ padding: "24px 22px", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: -40, right: -30, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(43,227,164,0.14), transparent 70%)" }} />
        <div className="eyebrow">Earned with Pact</div>
        <div className="stat-huge" style={{ fontSize: 60, marginTop: 10 }}>
          <CountUp to={LIFETIME.earned} prefix="$" dur={1400} />
        </div>
        <div style={{ display: "flex", gap: 26, marginTop: 20 }}>
          <Sub label="This month" value="$50" />
          <div style={{ width: 1, background: "var(--line)" }} />
          <Sub label="Pending" value="$25" accent />
        </div>
      </div>

      {/* cash out */}
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <div className="row between">
          <div>
            <div style={{ color: "var(--dim)", fontSize: 13.5, fontWeight: 600 }}>Available to cash out</div>
            <div className="tnum" style={{ fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em", marginTop: 4 }}>
              ${LIFETIME.available}.00
            </div>
          </div>
          <div style={{ textAlign: "right", color: "var(--faint)", fontSize: 12.5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
              <IcBank size={15} /> Chase ···· 4291
            </div>
          </div>
        </div>
        <button
          className="btn btn-acc btn-block"
          style={{ marginTop: 18, height: 52 }}
          onClick={() => setCashedOut(true)}
          disabled={cashedOut}
        >
          {cashedOut ? (<><IcCheck size={18} /> On its way</>) : "Cash out to bank"}
        </button>
        <AnimatePresence>
          {cashedOut && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              style={{ overflow: "hidden", color: "var(--dim)", fontSize: 13, textAlign: "center", marginTop: 12 }}
            >
              ${LIFETIME.available}.00 sent — arrives in 1–2 business days.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* chart */}
      <div className="card card-pad" style={{ marginTop: 14 }}>
        <div className="row between" style={{ marginBottom: 4 }}>
          <div className="eyebrow">Monthly earnings</div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--acc)", fontSize: 12.5, fontWeight: 700 }}>
            <IcArrowUp size={13} /> trending up
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, alignItems: "end", height: 120, marginTop: 18 }}>
          {EARN_BY_MONTH.map((m, i) => {
            const h = (m.v / max) * 100;
            const last = i === EARN_BY_MONTH.length - 1;
            return (
              <div key={m.m} style={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end", gap: 8 }}>
                <div className="tnum" style={{ fontSize: 11.5, fontWeight: 700, color: last ? "var(--acc)" : "var(--faint)" }}>${m.v}</div>
                <div style={{ width: "100%", maxWidth: 30, height: "100%", display: "flex", alignItems: "flex-end" }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: "100%", borderRadius: 8, background: last ? "var(--acc)" : "rgba(255,255,255,0.22)" }}
                  />
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--faint)" }}>{m.m}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* history */}
      <div style={{ marginTop: 26, marginBottom: 12 }}>
        <div className="eyebrow">Payout history</div>
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        {PAYOUTS.map((p, i) => {
          const m = METRICS[p.metric];
          const Icon = METRIC_ICON[p.metric];
          return (
            <div key={p.id}>
              {i > 0 && <div className="divider" style={{ marginLeft: 70 }} />}
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 18px" }}>
                <Glyph size={42} radius={13}><Icon size={20} /></Glyph>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14.5, letterSpacing: "-0.02em" }}>{m.name}</div>
                  <div style={{ color: "var(--faint)", fontSize: 12.5, marginTop: 1 }}>{p.cycle} · {p.detail}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="tnum mono" style={{ fontWeight: 700, fontSize: 15, color: "var(--acc)" }}>+${p.amount}.00</div>
                  <div style={{ color: "var(--faint)", fontSize: 11.5, marginTop: 1 }}>{p.date}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Sub({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div style={{ color: "var(--faint)", fontSize: 12 }}>{label}</div>
      <div className="tnum" style={{ fontWeight: 800, fontSize: 19, marginTop: 3, color: accent ? "var(--acc)" : "var(--text)" }}>{value}</div>
    </div>
  );
}
