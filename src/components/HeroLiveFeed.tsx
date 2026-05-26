import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { CheckCircle2, Calendar, ArrowUpRight } from "lucide-react";

/**
 * The animated "Today's pipeline" card shown on the right side of
 * the hero. New meeting rows fade-in every couple of seconds,
 * the oldest row drops off the bottom, and the running counter
 * ticks upward. Designed to be on-brand premium SaaS — looks like
 * the product actually working in real time.
 */

type Row = {
  id: number;
  company: string;
  who: string;
  time: string;
  signal: string;
};

// The pool we rotate through. Each new row stamps a unique id so
// AnimatePresence can track exits cleanly.
const POOL: Omit<Row, "id">[] = [
  { company: "Verge AI",         who: "Head of Growth",       time: "Tue 11:00 PT",  signal: "raised Series A · hiring 4 AEs" },
  { company: "Northwind",        who: "VP Sales",             time: "Wed 09:30 PT",  signal: "swapped from HubSpot last week" },
  { company: "Loop Robotics",    who: "Founder",              time: "Thu 14:00 PT",  signal: "30 engineers · no SDR yet" },
  { company: "Cleartide Health", who: "Director of Demand",   time: "Fri 10:15 PT",  signal: "ad spend up 3× this quarter" },
  { company: "Brightline",       who: "CRO",                  time: "Mon 16:00 PT",  signal: "rebuilding GTM team" },
  { company: "Mercato",          who: "Founder & CEO",        time: "Tue 13:30 PT",  signal: "shipped enterprise plan" },
  { company: "Asteroid Labs",    who: "Head of Revenue",      time: "Wed 11:45 PT",  signal: "doubled headcount in Q2" },
  { company: "Tessera",          who: "VP Sales",             time: "Thu 09:00 PT",  signal: "open Senior AE role · 30 days" },
];

export default function HeroLiveFeed() {
  const [rows, setRows] = useState<Row[]>(() =>
    POOL.slice(0, 4).map((r, i) => ({ ...r, id: i + 1 })),
  );
  const [count, setCount] = useState(47);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let nextId = rows.length + 1;
    const interval = setInterval(() => {
      const fresh = POOL[Math.floor(Math.random() * POOL.length)];
      setRows((prev) => {
        const next = [{ ...fresh, id: nextId++ }, ...prev];
        return next.slice(0, 4);
      });
      setCount((c) => c + 1);
    }, 3400);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="glass-volt neon-edge relative w-full overflow-hidden"
      style={{ borderRadius: 18 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[color:var(--color-line)] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-emerald-300">
            Live · Laipord pipeline
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-text-dim)]">
          <Calendar size={12} />
          today
        </div>
      </div>

      {/* Counter row */}
      <div className="px-6 pt-5 pb-4">
        <div className="flex items-baseline gap-2">
          <motion.span
            key={count}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[44px] font-bold leading-none tracking-[-0.025em] text-volt"
          >
            {count}
          </motion.span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[color:var(--color-text-muted)]">
            meetings booked
          </span>
        </div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-text-dim)]">
          + last hour from sequences sent overnight
        </div>
      </div>

      {/* Animated rows */}
      <ul className="relative space-y-2 px-3 pb-5">
        <AnimatePresence initial={false}>
          {rows.map((r, idx) => (
            <motion.li
              key={r.id}
              layout
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 rounded-xl bg-white/[0.025] px-3 py-2.5 ring-1 ring-inset ring-white/[0.04]"
            >
              <div
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full"
                style={
                  idx === 0
                    ? {
                        background: "linear-gradient(180deg, rgba(34,211,238,0.30), rgba(6,182,212,0.10))",
                        boxShadow: "inset 0 0 0 1px rgba(34,211,238,0.50), 0 0 18px rgba(34,211,238,0.30)",
                        color: "#a4f9ff",
                      }
                    : {
                        background: "rgba(255,255,255,0.04)",
                        color: "rgba(167,243,255,0.55)",
                      }
                }
              >
                <CheckCircle2 size={14} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[13.5px] font-semibold tracking-[-0.005em] text-white truncate">
                    {r.company}
                  </span>
                  <ArrowUpRight size={12} className="text-[color:var(--color-text-dim)] flex-shrink-0" />
                  <span className="text-[12px] text-[color:var(--color-text-soft)] truncate">{r.who}</span>
                </div>
                <div className="mt-0.5 truncate text-[11px] text-[color:var(--color-text-dim)]">
                  <span className="font-mono uppercase tracking-[0.14em] text-[color:var(--color-text-muted)]">{r.time}</span>
                  <span className="mx-1.5 opacity-50">·</span>
                  {r.signal}
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Footer reflection */}
      <div className="border-t border-[color:var(--color-line)] px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-text-muted)]">
        each booking · enriched · briefed · on your calendar in &lt;5 min
      </div>
    </div>
  );
}
