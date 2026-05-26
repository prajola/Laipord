import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");

  return (
    <section className="mx-auto flex max-w-[420px] flex-col px-6 pt-40 pb-24">
      <div className="eyebrow self-start"><span className="eyebrow-dot" />Sign in</div>
      <h1 className="heading-md mt-5">Welcome back.</h1>
      <p className="mt-3 text-[14.5px] text-[color:var(--color-text-soft)]">
        We'll send a one-time magic link.
      </p>

      <form
        className="mt-8 flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Magic link sent to " + email);
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[color:var(--color-text-soft)]">Work email</span>
          <input
            type="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full rounded-lg bg-[#0a0a0a] px-3.5 py-2.5 text-[14px] text-white outline-none ring-0 transition-shadow focus:shadow-[0_0_0_2px_rgba(255,255,255,0.22)]"
          />
        </label>
        <button type="submit" className="btn btn-primary mt-1">Send magic link</button>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-text-dim)] text-center">
          No password · single-use link · expires in 10 min
        </p>
      </form>
    </section>
  );
}
