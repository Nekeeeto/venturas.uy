const projects = [
  {
    id: "pyro",
    name: "PYRO",
    headline: "Sistema de métricas en tiempo real",
    description:
      "Dashboard con IA para análisis de datos en tiempo real, alertas automáticas y reportes generados por inteligencia artificial.",
    tags: ["Next.js", "IA", "Real-time", "Uruguay"],
    accentColor: "var(--gradient-violet)",
    featured: true,
  },
  {
    id: "vesta",
    name: "Vesta",
    headline: "El sistema operativo del local",
    description:
      "Mostrador, cocina, stock y dirección sincronizados en tiempo real. Pedido → cocina → entrega → caja, con módulos a medida de cada operación.",
    tags: ["Gastronomía", "POS", "KDS", "Real-time"],
    accentColor: "var(--gradient-magenta)",
    featured: true,
  },
  {
    id: "smashed-burgers",
    name: "Smashed Burgers",
    description:
      "Sistema a medida para hamburguesería en Maldonado: mostrador, cocina por estaciones, caja y delivery en un solo flujo.",
    tags: ["Gastronomía", "KDS", "POS"],
    accentColor: "var(--gradient-pink)",
    featured: false,
  },
  {
    id: "nami-sushi",
    name: "Nami Sushi",
    description:
      "Sistema a medida para casa de sushi: salón, barra, cocina caliente, stock perecedero y delivery en un solo flujo.",
    tags: ["Gastronomía", "KDS", "POS"],
    accentColor: "var(--gradient-violet)",
    featured: false,
  },
  {
    id: "casa-miguel",
    name: "Casa Miguel",
    description:
      "E-commerce a medida para comercio de golosinas, cotillón, pirotecnia y más. Catálogo amplio, combos y envíos en el día — casamiguel.uy.",
    tags: ["E-commerce", "Retail", "Web"],
    accentColor: "var(--gradient-magenta)",
    featured: false,
  },
  {
    id: "pos",
    name: "Sistema de Punto de Venta",
    description:
      "Solución POS completa con gestión de inventario, facturación electrónica y reportes de ventas.",
    tags: ["POS", "Facturación", "Inventario"],
    accentColor: "var(--gradient-pink)",
    featured: false,
  },
] as const;

function accentVar(accentColor: string) {
  return accentColor.slice(4, -1);
}

export function Portfolio() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="portfolio" className="py-16 md:py-24">
      <div className="max-w-[var(--max-width-content)] mx-auto px-[var(--spacing-container-padding)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--gradient-pink)]">
              PORTFOLIO
            </span>
            <h2 className="font-[var(--font-display)] text-[32px] md:text-[48px] font-bold tracking-tight leading-[1.2] text-[var(--text-primary)] mt-2">
              Proyectos <span className="text-gradient">reales</span>
            </h2>
          </div>
          <a
            href="#cta"
            className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--on-surface-variant)] hover:text-[var(--text-primary)] transition-colors duration-200 shrink-0 self-end pb-1"
          >
            Ver todos →
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project) => (
            <div
              key={project.id}
              className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[20px] overflow-hidden hover:border-[var(--primary)]/50 transition-colors duration-200 h-full flex flex-col group"
            >
              <div className="h-48 md:h-56 bg-gradient-to-br from-[var(--border-subtle)] to-[var(--surface-container-lowest)] flex items-center justify-center relative overflow-hidden">
                <span
                  className="absolute font-[var(--font-display)] text-[96px] md:text-[120px] font-extrabold tracking-tight select-none opacity-10 text-[var(--text-primary)]"
                  aria-hidden
                >
                  {project.name}
                </span>
                <span className="relative z-10 font-[var(--font-display)] text-[48px] md:text-[56px] font-extrabold tracking-tight text-gradient">
                  {project.name}
                </span>
              </div>
              <div className="p-8 flex flex-col gap-4 flex-1">
                <h3 className="font-[var(--font-display)] text-[24px] md:text-[28px] font-bold tracking-tight leading-[1.3] text-[var(--text-primary)]">
                  {"headline" in project ? project.headline : project.name}
                </h3>
                <p className="font-[var(--font-body)] text-[var(--text-muted)] text-[16px] leading-[1.6] flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[var(--font-display)] text-[10px] font-bold tracking-[1px] uppercase px-3 py-1 rounded-full bg-[var(--border-subtle)] text-[var(--on-surface-variant)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((project) => (
            <div
              key={project.id}
              className="bg-[var(--surface-card)] border border-[var(--border-subtle)] p-8 rounded-[20px] flex flex-col gap-4 hover:border-[var(--primary)]/50 transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--surface-container)] flex items-center justify-center shrink-0">
                <span
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: `var(${accentVar(project.accentColor)})`,
                  }}
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h4 className="font-[var(--font-display)] text-[16px] font-bold leading-[1.6] text-[var(--text-primary)]">
                  {project.name}
                </h4>
                <p className="font-[var(--font-body)] text-[var(--text-muted)] text-sm leading-[1.6] flex-1">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-[var(--font-display)] text-[10px] font-bold tracking-[1px] uppercase px-3 py-1 rounded-full bg-[var(--border-subtle)] text-[var(--on-surface-variant)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
