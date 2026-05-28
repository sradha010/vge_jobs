const brands = [
  "AURORA", "NEXUS", "PIXELFORGE", "ORBIT", "QUANTUM",
  "HYPERLINK", "STELLAR", "VOLT", "PRISM", "NEBULA", "ECHO",
];

export function ClientLogos({ title = "Trusted by ambitious brands" }: { title?: string }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-10">
          {title}
        </p>
        <div className="marquee">
          <div className="marquee-track">
            {brands.map((b) => <BrandPill key={b} name={b} />)}
          </div>
          <div className="marquee-track" aria-hidden>
            {brands.map((b) => <BrandPill key={b + "2"} name={b} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandPill({ name }: { name: string }) {
  return (
    <div className="shrink-0 px-8 py-4 rounded-2xl glass font-display font-semibold text-xl tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
      {name}
    </div>
  );
}
