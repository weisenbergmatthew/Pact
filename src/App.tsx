import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Cadence, Device, MetricId } from "./data";
import { StatusBar } from "./ui";
import { IcEarnings, IcProfile, IcStandings, IcToday } from "./icons";
import { Onboarding } from "./screens/Onboarding";
import { Today } from "./screens/Today";
import { Earnings } from "./screens/Earnings";
import { Standings } from "./screens/Standings";
import { Profile } from "./screens/Profile";

export interface Config {
  device: Device;
  metric: MetricId;
  goal: number;
  cadence: Cadence;
}

type Tab = "today" | "earnings" | "standings" | "profile";

const TABS: {
  id: Tab;
  label: string;
  Icon: (p: { size?: number }) => React.ReactNode;
}[] = [
  { id: "today", label: "Today", Icon: IcToday },
  { id: "earnings", label: "Earnings", Icon: IcEarnings },
  { id: "standings", label: "Standings", Icon: IcStandings },
  { id: "profile", label: "You", Icon: IcProfile },
];

export default function App() {
  const [config, setConfig] = useState<Config | null>(null);
  const [tab, setTab] = useState<Tab>("today");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  return (
    <div className="viewport">
      <div className="app">
        <StatusBar />

        <AnimatePresence mode="wait">
          {!config ? (
            <motion.div
              key="onboard"
              style={{ flex: 1, display: "flex", minHeight: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Onboarding onDone={(c) => { setConfig(c); setTab("today"); }} />
            </motion.div>
          ) : (
            <motion.div
              key="app"
              style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="scroll" ref={scrollRef}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {tab === "today" && (
                      <Today config={config} onGoStandings={() => setTab("standings")} />
                    )}
                    {tab === "earnings" && <Earnings />}
                    {tab === "standings" && <Standings config={config} />}
                    {tab === "profile" && <Profile config={config} onChange={setConfig} />}
                  </motion.div>
                </AnimatePresence>
              </div>

              <nav className="tabbar">
                {TABS.map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      className={`tab${active ? " active" : ""}`}
                      onClick={() => setTab(t.id)}
                    >
                      <t.Icon />
                      <span className="tab-label">{t.label}</span>
                      {active && (
                        <motion.span
                          layoutId="tab-dot"
                          style={{
                            position: "absolute",
                            top: -9,
                            width: 5,
                            height: 5,
                            borderRadius: 999,
                            background: "var(--acc)",
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
