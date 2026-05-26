import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight, Sparkles, Calendar, Brain, Target,
  Zap, ShieldCheck, BarChart3, Play,
} from "lucide-react";
import Constellation from "@/components/Constellation";
import HeroLiveFeed from "@/components/HeroLiveFeed";

/* ============================================================
   LAIPORD — Home v2 (futuristic rebuild)
   Constellation background + cursor light + headline that
   reveals letter-by-letter on load + scroll-driven hero parallax
   + animated neon-edged cards + marquee + bold numbers.
   ============================================================ */
export default function Home() {
  return (
    <>
      <Constellation />
      <Hero />
      <BrandMarquee />
      <Pillars />
      <How />
      <Stats />
      <CTA />
    </>
  );
}

/* ─── HERO ───────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[92vh] overflow-hidden pt-28 pb-24"
    >
      {/* Cyan-gold spotlight behind hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] top-[-10%] -z-10 h-[760px] w-[1200px] opacity-90"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255, 167, 38, 0.22), rgba(34, 211, 238, 0.10) 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] top-[20%] -z-10 h-[600px] w-[800px] opacity-80"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34, 211, 238, 0.20), transparent 70%)",
        }}
      />

      {/* Perspective grid floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[60vh] opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.18) 1px, transparent 1px),linear-gradient(to bottom, rgba(34,211,238,0.18) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%)",
          transform: "perspective(900px) rotateX(56deg) translateZ(0)",
          transformOrigin: "center bottom",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-[1.05fr_minmax(0,_460px)] lg:gap-16"
      >
        {/* LEFT — copy */}
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden />
              Live · private beta
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[color:var(--color-text-dim)]">
              47 meetings booked today
            </span>
          </motion.div>

          <h1 className="heading-xl mt-6 max-w-[640px]">
            {/* Top line — single clean fade + drift + slight scale-up */}
            <motion.span
              className="block text-white"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            >
              The AI sales specialist
            </motion.span>
            {/* Bottom line — mask-wipe reveal that paints the cyan
                gradient left → right after the top line lands. */}
            <motion.span
              className="block text-volt shine relative overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              style={{ paddingBottom: "0.06em" }}
            >
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10"
                initial={{ x: "-2%" }}
                animate={{ x: "102%" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, transparent 35%, rgba(4,6,12,0.85) 50%, transparent 65%, transparent 100%)",
                  mixBlendMode: "normal",
                }}
              />
              that books while you sleep.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[500px] text-[15px] leading-relaxed text-[color:var(--color-text-soft)] md:text-[15.5px]"
          >
            Laipord finds the right buyers, writes outbound that earns the reply,
            and lands qualified meetings on your calendar — every day, on its own.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="#book" className="btn btn-volt btn-lg">
              Book a demo <ArrowRight size={16} />
            </a>
            <a href="#how-it-works" className="btn btn-ghost btn-lg">
              <Play size={14} /> See how it works
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-text-dim)]"
          >
            <li className="flex items-center gap-2">
              <ShieldCheck size={12} className="text-[color:var(--color-volt-300)]" /> 30-day pilot
            </li>
            <li className="flex items-center gap-2">
              <Sparkles size={12} className="text-[color:var(--color-volt-300)]" /> Replies sound human
            </li>
            <li className="flex items-center gap-2">
              <Zap size={12} className="text-[color:var(--color-volt-300)]" /> Set up in &lt; 1 day
            </li>
          </motion.ul>
        </div>

        {/* RIGHT — live product mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Floating glow behind the card */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-8 -z-10 opacity-90"
            style={{
              background:
                "radial-gradient(closest-side, rgba(34, 211, 238, 0.20), transparent 70%)",
              filter: "blur(8px)",
            }}
          />
          <HeroLiveFeed />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Endless brand marquee ─────────────────────────────────── */
function BrandMarquee() {
  const items = [
    "Series A SaaS · $4M ARR",
    "Founder-led outbound",
    "Devtools + AI startups",
    "Fintech · 12 reps",
    "Verified B2B logos",
    "EU + US territories",
  ];
  return (
    <section className="mx-auto mt-4 max-w-[100vw] py-6">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[color:var(--color-text-dim)] text-center mb-3">
        Built for
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {[...items, ...items].map((it, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.18em] text-[color:var(--color-text-muted)]"
            >
              <span className="h-1 w-1 rounded-full bg-[color:var(--color-volt-500)]" />
              {it}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PILLARS — neon-edged cards ────────────────────────────── */
function Pillars() {
  const pillars = [
    {
      icon: Target,
      tone: "volt",
      eyebrow: "01 · Signal",
      title: "Knows who to chase.",
      body: "Intent signals from hiring data, tech-stack changes, funding events, exec moves. Ranks the accounts most likely to buy this quarter.",
    },
    {
      icon: Brain,
      tone: "gold",
      eyebrow: "02 · Voice",
      title: "Writes like a human.",
      body: "Each message is personalised on something specific — a product change, a tweet, an open role. Buyers reply because the message earns it.",
    },
    {
      icon: Calendar,
      tone: "volt",
      eyebrow: "03 · Outcome",
      title: "Books the meeting.",
      body: "Replies are triaged, objections handled, meetings land on your calendar with the right brief already attached.",
    },
  ];

  return (
    <section id="features" className="relative mx-auto mt-24 max-w-[1240px] px-6 md:mt-32">
      <SectionHead
        eyebrow="What it does"
        title={<>One AI that runs your top-of-funnel, <span className="text-volt">end to end.</span></>}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`${p.tone === "volt" ? "glass-volt" : "glass-gold"} neon-edge p-7`}
            style={{ ["--neon-angle" as any]: `${i * 120}deg` }}
          >
            <div
              className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl"
              style={
                p.tone === "volt"
                  ? {
                      background: "linear-gradient(180deg, rgba(34,211,238,0.20), rgba(6,182,212,0.05))",
                      boxShadow: "inset 0 0 0 1px rgba(34,211,238,0.40)",
                      color: "#a4f9ff",
                    }
                  : {
                      background: "linear-gradient(180deg, rgba(255,167,38,0.20), rgba(255,123,0,0.05))",
                      boxShadow: "inset 0 0 0 1px rgba(255,167,38,0.40)",
                      color: "#ffd166",
                    }
              }
            >
              <p.icon size={22} />
            </div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[color:var(--color-text-dim)]">
              {p.eyebrow}
            </div>
            <h3 className="heading-md mt-2 text-[22px]">{p.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[color:var(--color-text-soft)]">{p.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ─── HOW — 4-step horizontal flow with connecting line ──────── */
function How() {
  const steps = [
    { icon: Sparkles,    label: "Connect your ICP",    body: "Job titles, company shape, signals you trust." },
    { icon: Target,      label: "Outbound runs daily", body: "Personalised emails + LinkedIn. Replies routed correctly." },
    { icon: Brain,       label: "Objections handled",  body: "Common patterns answered before a human steps in." },
    { icon: Calendar,    label: "Meeting on calendar", body: "Qualified prospects, briefed and booked." },
  ];
  return (
    <section id="how-it-works" className="relative mx-auto mt-24 max-w-[1240px] px-6 md:mt-32">
      <SectionHead
        eyebrow="How it works"
        title={<>Wake up to <span className="text-gold">qualified meetings.</span></>}
      />
      <div className="relative">
        {/* connecting line */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px md:block"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(34,211,238,0.45) 15%, rgba(255,167,38,0.45) 50%, rgba(34,211,238,0.45) 85%, transparent)",
          }}
        />
        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass p-6 relative"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-volt-500)]/40 bg-[color:var(--color-volt-500)]/10 font-mono text-[12px] font-bold text-[color:var(--color-volt-300)]">
                  0{i + 1}
                </span>
                <s.icon size={16} className="text-[color:var(--color-volt-300)]" />
              </div>
              <h3 className="text-[16px] font-semibold tracking-[-0.005em] text-white">{s.label}</h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[color:var(--color-text-soft)]">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── STATS — oversized numbers on glass-volt card ─────────── */
function Stats() {
  const stats = [
    { num: "11×",     label: "Meetings booked per rep" },
    { num: "37%",     label: "Reply rate in pilots" },
    { num: "<5 min",  label: "AI response to inbound" },
    { num: "24/7",    label: "Laipord is on shift" },
  ];
  return (
    <section className="mx-auto mt-24 max-w-[1240px] px-6 md:mt-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass-volt neon-edge overflow-hidden p-10 md:p-14"
      >
        <div className="grid gap-10 text-center md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label}>
              <div
                className="font-display font-bold tracking-[-0.025em] text-volt"
                style={{ fontSize: "clamp(44px,5vw,72px)", lineHeight: 1 }}
              >
                {s.num}
              </div>
              <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[color:var(--color-text-muted)]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-mono uppercase tracking-[0.18em] text-[color:var(--color-text-dim)]">
          <span className="inline-flex items-center gap-2"><ShieldCheck size={13} /> Replies stay yours</span>
          <span className="inline-flex items-center gap-2"><Zap size={13} /> Setup in a day</span>
          <span className="inline-flex items-center gap-2"><BarChart3 size={13} /> Pipeline you can audit</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Closing CTA ──────────────────────────────────────────── */
function CTA() {
  return (
    <section id="book" className="relative mx-auto mt-24 max-w-[1240px] px-6 text-center md:mt-32">
      <div className="mx-auto max-w-[760px]">
        <div className="eyebrow"><span className="eyebrow-dot" />Book a demo</div>
        <h2 className="heading-lg mt-5">
          Bring us your worst pipeline.{" "}
          <span className="text-volt">We'll fix it in 30 minutes.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-[15.5px] text-[color:var(--color-text-soft)]">
          A 30-minute walkthrough on your actual ICP. We plug in real signals, draft sequences live, and you'll see why teams stop running outbound the old way.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="mailto:hello@laipord.com?subject=Demo%20request" className="btn btn-volt btn-lg">
            Email us a slot <ArrowRight size={16} />
          </a>
          <a href="/about" className="btn btn-ghost btn-lg">Read our story</a>
        </div>
      </div>
    </section>
  );
}

/* ─── shared section heading ──────────────────────────────────── */
function SectionHead({ eyebrow, title }: { eyebrow: string; title: React.ReactNode }) {
  return (
    <div className="mb-12 text-center">
      <div className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</div>
      <h2 className="heading-lg mx-auto mt-5 max-w-[820px]">{title}</h2>
    </div>
  );
}
