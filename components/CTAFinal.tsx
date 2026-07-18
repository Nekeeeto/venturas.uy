export function CTAFinal() {
  return (
    <section id="cta" className="py-16 md:py-24 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[10%] left-1/2 -translate-x-1/2 w-3/5 h-2/5 bg-[radial-gradient(circle,rgba(255,110,199,0.1)_0%,transparent_70%)] z-0"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-[var(--spacing-container-padding)] text-center flex flex-col items-center gap-8">
        <h2 className="font-[var(--font-display)] text-[48px] md:text-[64px] font-bold tracking-tight leading-[1.1] text-[var(--text-primary)]">
          ¿Listo para construir
          <br />
          <span className="text-gradient">algo épico?</span>
        </h2>

        <p className="font-[var(--font-body)] text-[18px] leading-[1.6] text-[var(--text-muted)] max-w-xl">
          Contanos tu idea. En 24 horas te respondemos con un diagnóstico
          honesto de lo que se puede hacer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="mailto:hola@venturas.uy"
            className="inline-flex items-center justify-center px-10 py-5 rounded-full font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-white bg-[image:var(--background-image-main-gradient)] hover:scale-105 active:scale-95 transition-transform duration-150"
          >
            Hablemos
          </a>
          <a
            href="https://wa.me/59899000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 rounded-full font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--text-primary)] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--primary)] transition-colors duration-200"
          >
            WhatsApp directo
          </a>
        </div>
      </div>
    </section>
  );
}
