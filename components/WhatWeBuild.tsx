const services = [
  {
    icon: "⚡",
    title: "Ecosistemas completos",
    description:
      "Toda la infraestructura digital de tu negocio: web, gestión, automatizaciones, pagos — integrado y con IA desde el día uno.",
    tags: ["Web App", "Dashboard", "IA", "Pagos"],
    highlight: true,
  },
  {
    icon: "🛠",
    title: "Desarrollos a medida",
    description:
      "Sin plantillas, sin atajos. Construimos exactamente lo que tu negocio necesita, con la stack correcta para escalar.",
    tags: ["Backend", "APIs", "Bases de datos"],
    highlight: false,
  },
  {
    icon: "🧾",
    title: "Funciones específicas",
    description:
      "Punto de venta, sistema de pedidos, automatizaciones de WhatsApp — lo que necesitás, sin lo que no. Rápido y enfocado.",
    tags: ["POS", "WhatsApp Bot", "Pedidos"],
    highlight: false,
  },
  {
    icon: "🤖",
    title: "Integraciones con IA",
    description:
      "Agentes, chatbots, análisis de datos, automatizaciones — inteligencia artificial que trabaja dentro de tu operación.",
    tags: ["Agentes", "Chatbot", "Análisis"],
    highlight: false,
  },
];

export function WhatWeBuild() {
  return (
    <section
      id="que-hacemos"
      className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-[#1b1245] via-[#29105a] to-[#140d37]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D0D1A] to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7B2FF7]/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-[#FF6EC7]/20 blur-3xl" />

      <div className="relative z-10 max-w-[var(--max-width-content)] mx-auto px-[var(--spacing-container-padding)]">
        <div className="text-center mb-16">
          <span className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-white/80">
            SERVICIOS
          </span>
          <h2 className="font-[var(--font-display)] text-[32px] md:text-[48px] font-bold tracking-tight leading-[1.2] text-[var(--text-primary)] mt-4">
            Qué{" "}
            <span className="text-gradient">construimos</span>
          </h2>
          <p className="font-[var(--font-body)] text-white/70 max-w-xl mx-auto mt-4 text-[18px] leading-[1.6]">
            No vendemos plantillas. Desarrollamos soluciones reales que
            resuelven problemas reales de tu negocio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ icon, title, description, tags, highlight }) => (
            <div
              key={title}
              className={`relative p-8 rounded-[20px] flex flex-col gap-6 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
                highlight
                  ? "bg-gradient-to-br from-[#7B2FF7] to-[#FF6EC7] border border-white/20 shadow-[0_16px_40px_rgba(123,47,247,0.35)]"
                  : "bg-black/25 border border-white/15 hover:border-white/30 hover:bg-black/35"
              }`}
            >
              <div className="relative z-10 flex flex-col gap-6 h-full">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-2xl shrink-0">
                  {icon}
                </div>
                <div className="flex flex-col gap-3 flex-1">
                  <h3
                    className={`font-[var(--font-display)] text-[16px] font-bold leading-[1.6] ${
                      highlight ? "text-white" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`font-[var(--font-body)] text-[16px] leading-[1.6] flex-1 ${
                      highlight ? "text-white" : "text-white/75"
                    }`}
                  >
                    {description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[var(--font-display)] text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-black/10 text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
