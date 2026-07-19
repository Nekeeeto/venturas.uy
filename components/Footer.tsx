import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Instagram", href: "#" },
  { label: "WhatsApp", href: "#" },
  { label: "Email", href: "mailto:hola@venturas.uy" },
];

export function Footer() {
  return (
    <footer className="py-12 border-t border-[var(--border-subtle)] bg-[var(--surface-container-lowest)]">
      <div className="max-w-[var(--max-width-content)] mx-auto px-[var(--spacing-container-padding)] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <Image
            src="/assets/logo venturas horizontal.png"
            alt="Venturas"
            width={120}
            height={30}
            priority
          />
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--text-muted)] hover:text-[var(--gradient-pink)] transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <Link
            href="/auth/login"
            className="font-[var(--font-display)] text-[12px] font-bold tracking-[1px] uppercase text-[var(--text-muted)] hover:text-[var(--gradient-pink)] transition-colors duration-200"
          >
            Ya sos cliente? Entrar al portal
          </Link>
        </nav>

        <p className="font-[var(--font-display)] text-[10px] font-bold tracking-[1px] uppercase text-[var(--text-muted)]">
          © 2025 Venturas.uy
        </p>
      </div>
    </footer>
  );
}
