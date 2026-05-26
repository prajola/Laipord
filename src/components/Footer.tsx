import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-[color:var(--color-line)] py-14">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-7 w-7 rounded-full shadow-[0_0_18px_var(--color-volt-glow)]" />
            <span
              className="font-display text-[18px] font-bold tracking-[-0.015em]"
              style={{
                background:
                  "linear-gradient(90deg, #ffffff 0%, #ffffff 32%, #a4f9ff 60%, #22d3ee 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Laipord
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[13.5px] text-[color:var(--color-text-muted)] leading-relaxed">
            The AI sales specialist. Finds buyers, runs outbound, books the meetings.
          </p>
        </div>

        <FooterCol title="Product" links={[
          { to: "/", label: "Home" },
          { to: "/pricing", label: "Pricing" },
          { to: "/about", label: "About" },
          { to: "/login", label: "Log in" },
        ]} />
        <FooterCol title="Resources" links={[
          { to: "/about", label: "Story" },
          { to: "/#features", label: "Features" },
          { to: "/#how-it-works", label: "How it works" },
        ]} />
        <FooterCol title="Legal" links={[
          { to: "/privacy", label: "Privacy" },
          { to: "/terms", label: "Terms" },
        ]} />
      </div>
      <div className="mx-auto mt-10 flex max-w-[1240px] flex-col items-start justify-between gap-2 border-t border-[color:var(--color-line)] px-6 pt-6 text-[12px] text-[color:var(--color-text-dim)] md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} Laipord. All rights reserved.</span>
        <span className="font-mono uppercase tracking-[0.24em]">Built for serious teams</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <div className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[color:var(--color-text-dim)]">{title}</div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="text-[13.5px] text-[color:var(--color-text-soft)] hover:text-[color:var(--color-gold-300)] transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
