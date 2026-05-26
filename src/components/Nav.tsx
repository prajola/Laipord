import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-xl bg-[color:var(--color-void)]/72 border-b border-[color:var(--color-line)]"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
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

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                [
                  "rounded-full px-4 py-2 text-[13.5px] font-medium tracking-[-0.005em] transition-colors",
                  isActive
                    ? "text-white bg-white/[0.05]"
                    : "text-[color:var(--color-text-soft)] hover:text-white hover:bg-white/[0.04]",
                ].join(" ")
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login" className="btn btn-ghost hidden sm:inline-flex">Log in</Link>
          <Link to="/#book" className="btn btn-primary hidden sm:inline-flex">Book a demo</Link>
          <button
            type="button"
            className="md:hidden rounded-full p-2 text-white border border-[color:var(--color-line-strong)]"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[color:var(--color-line)] bg-[color:var(--color-void)]/92 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-[1240px] flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-[15px] font-medium text-white hover:bg-white/[0.05]"
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 flex gap-2">
              <Link to="/login" className="btn btn-ghost flex-1" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/#book" className="btn btn-primary flex-1" onClick={() => setOpen(false)}>Book a demo</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
