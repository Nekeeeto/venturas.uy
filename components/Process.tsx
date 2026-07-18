const steps = [
  {
    number: "1",
    title: "Entendemos tu negocio",
    description:
      "Charla de diagnóstico sin ventas ni humo. Entendemos qué problema real hay que resolver y qué oportunidad existe.",
  },
  {
    number: "2",
    title: "Diseñamos la solución",
    description:
      "Te mostramos qué vamos a construir, cómo funciona y cuánto cuesta. Propuesta concreta, todo claro.",
  },
  {
    number: "3",
    title: "Desarrollamos con IA",
    description:
      "Construimos rápido, mostramos avances, iteramos con tu feedback en tiempo real. IA integrada desde el primer día.",
  },
  {
    number: "4",
    title: "Entregamos y acompañamos",
    description:
      "Lanzamos, capacitamos y quedamos disponibles para evolucionar el sistema contigo. No desaparecemos post-entrega.",
  },
];

export function Process() {
  return (
    <section id="proceso" className="py-16 md:py-24">
      <div className="max-w-[var(--max-width-content)] mx-auto px-[var(--spacing-container-padding)]">
        <div className="text-center mb-20">
          <span className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--gradient-magenta)]">
            PROCESO
          </span>
          <h2 className="font-[var(--font-display)] text-[32px] md:text-[48px] font-bold tracking-tight leading-[1.2] text-[var(--text-primary)] mt-4">
            Cómo <span className="text-gradient">trabajamos</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl mx-auto">
          {steps.map(({ number, title, description }) => (
            <div key={number} className="flex gap-6 group">
              <div className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-[var(--font-display)] text-[16px] font-bold text-white bg-[image:var(--background-image-main-gradient)] group-hover:scale-110 transition-transform duration-200">
                {number}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-[var(--font-display)] text-[16px] font-bold leading-[1.6] text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="font-[var(--font-body)] text-[16px] leading-[1.6] text-[var(--text-muted)]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
