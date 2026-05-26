export default function Pricing() {
  return (
    <section className="mx-auto max-w-[800px] px-6 pt-40 pb-24 text-center">
      <div className="eyebrow"><span className="eyebrow-dot" />Pricing</div>
      <h1 className="heading-lg mt-5">
        Priced for the teams that{" "}
        <span className="text-gold">actually need pipeline.</span>
      </h1>
      <p className="mt-6 text-[16px] text-[color:var(--color-text-soft)] leading-relaxed">
        Pricing layout coming next — tell me your tiers (e.g. Solo / Team / Custom) and the numbers and I'll build the full table.
      </p>
      <a href="mailto:hello@laipord.com?subject=Pricing" className="btn btn-primary btn-lg mt-8">Talk to us</a>
    </section>
  );
}
