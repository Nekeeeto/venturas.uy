import type { IconType } from "react-icons";
import { FaBuilding, FaCartShopping } from "react-icons/fa6";
import {
  SiGmail,
  SiGoogledrive,
  SiGooglesheets,
  SiInstagram,
  SiMercadopago,
  SiMeta,
  SiNotion,
  SiOpenai,
  SiShopify,
  SiSlack,
  SiStripe,
  SiTwilio,
  SiWhatsapp,
  SiZapier,
} from "react-icons/si";

const integrations: Array<{ name: string; Icon: IconType }> = [
  { name: "Mercado Pago", Icon: SiMercadopago },
  { name: "WhatsApp", Icon: SiWhatsapp },
  { name: "Instagram", Icon: SiInstagram },
  { name: "Google Drive", Icon: SiGoogledrive },
  { name: "Shopify", Icon: SiShopify },
  { name: "OpenAI", Icon: SiOpenai },
  { name: "Stripe", Icon: SiStripe },
  { name: "Twilio", Icon: SiTwilio },
  { name: "DAAC", Icon: FaBuilding },
  { name: "Meta Ads", Icon: SiMeta },
  { name: "Gmail", Icon: SiGmail },
  { name: "Google Sheets", Icon: SiGooglesheets },
  { name: "Notion", Icon: SiNotion },
  { name: "Slack", Icon: SiSlack },
  { name: "Zapier", Icon: SiZapier },
  { name: "MercadoLibre", Icon: FaCartShopping },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-40 md:pt-44 pb-16 md:pb-24 bg-[#0D0D1A]">
      <div aria-hidden className="absolute inset-0 z-0 pointer-events-none">
        <div className="hero-void-gradient" />
        <div className="hero-nebula hero-nebula-a" />
        <div className="hero-nebula hero-nebula-b" />
        <div className="hero-light-beam hero-light-beam-a" />
        <div className="hero-light-beam hero-light-beam-b" />
        <div className="hero-vignette" />
        <div className="hero-bottom-transition" />
      </div>

      <div className="relative z-10 max-w-[var(--max-width-content)] mx-auto px-[var(--spacing-container-padding)] flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-full px-4 py-2 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--gradient-pink)] shrink-0" />
          <span className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--on-surface-variant)]">
            Agencia de desarrollo con IA · Uruguay
          </span>
        </div>

        <h1 className="font-[var(--font-display)] text-3xl md:text-5xl font-bold tracking-tight leading-tight text-[var(--text-primary)] mb-6 max-w-4xl">
          Tu negocio merece
          <br />
          <span className="bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7] bg-clip-text text-transparent">
            tecnología de verdad
          </span>
        </h1>

        <p className="font-[var(--font-body)] text-[18px] leading-[1.6] text-[var(--text-muted)] mb-10 max-w-2xl">
          Construimos ecosistemas digitales completos con inteligencia
          artificial. Desde un punto de venta hasta la infraestructura entera
          de tu empresa.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-white bg-[image:var(--background-image-main-gradient)] hover:scale-105 active:scale-95 transition-transform duration-150"
          >
            Hablemos de tu proyecto
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--primary)] transition-colors duration-200"
          >
            Ver portfolio
          </a>
        </div>

      </div>

      <div className="relative z-10 w-full mt-10">
        <div className="w-full border-t border-white/5 mb-8" />

        <p className="text-sm text-white/40 uppercase tracking-widest text-center mb-6">
          Nos integramos con las herramientas que ya usás
        </p>

        <div className="hero-marquee-single relative left-1/2 -translate-x-1/2 w-screen">
          <div className="hero-marquee-track">
            {[...integrations, ...integrations].map(({ name, Icon }, index) => (
              <span
                key={`${name}-${index}`}
                className="inline-flex h-8 w-8 items-center justify-center shrink-0"
                aria-label={name}
                title={name}
              >
                <Icon className="h-4 w-4 text-white/65" />
              </span>
            ))}
            {[...integrations, ...integrations].map(({ name, Icon }, index) => (
              <span
                key={`${name}-loop-${index}`}
                className="inline-flex h-8 w-8 items-center justify-center shrink-0"
                aria-label={name}
                title={name}
              >
                <Icon className="h-4 w-4 text-white/65" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
