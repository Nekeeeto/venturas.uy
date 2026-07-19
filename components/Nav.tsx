"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { label: "QUÉ HACEMOS", id: "que-hacemos" },
  { label: "PORTFOLIO", id: "portfolio" },
  { label: "PROCESO", id: "proceso" },
];

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="16"
      height="16"
      className="block h-4 w-4 shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.532 5.856L.057 23.882l6.198-1.625A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.68.965.982-3.588-.235-.369A9.818 9.818 0 012.182 12C2.182 6.578 6.578 2.182 12 2.182S21.818 6.578 21.818 12 17.422 21.818 12 21.818z" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top, behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["que-hacemos", "portfolio", "proceso"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: 0.3,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block rounded-full bg-[rgba(13,13,26,0.6)] backdrop-blur-xl transition-all duration-300 ease-in-out ${isScrolled ? "px-5 py-2 min-w-[480px]" : "px-8 py-3 min-w-[640px]"}`}
        style={{
          border: `1px solid ${isScrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)"}`,
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        <div className="flex items-center justify-center">
          <Link
            href="/"
            className={`group relative block shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${isScrolled ? "w-7 hover:w-[130px]" : "w-[130px]"}`}
          >
            <Image
              src="/assets/logo_venturas_horizontal.png"
              alt="Venturas"
              width={130}
              height={34}
              className={`absolute left-0 top-1/2 -translate-y-1/2 transition-opacity duration-300 ${isScrolled ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}
              priority
            />
            <Image
              src="/assets/favicon.png"
              alt="Venturas"
              width={28}
              height={28}
              className={`absolute left-0 top-1/2 -translate-y-1/2 transition-opacity duration-300 ${isScrolled ? "opacity-100 group-hover:opacity-0" : "opacity-0"}`}
              priority
            />
            <span className="block h-[34px] w-full" />
          </Link>

          <nav className={`mx-8 flex items-center transition-all duration-300 ease-in-out ${isScrolled ? "gap-6" : "gap-8"}`}>
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className={`relative group pb-1 ${label === "QUÉ HACEMOS" ? "whitespace-nowrap" : ""}`}
              >
                <span
                  className={
                    activeSection === id
                      ? "text-white font-semibold"
                      : "text-white/60 font-medium"
                  }
                >
                  {label}
                </span>
                {activeSection === id ? (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7] opacity-100 scale-x-100 transition-all duration-300"
                  />
                ) : (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7] opacity-0 scale-x-0 transition-all duration-300" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-white/50 hover:text-white/80 transition-colors duration-200 whitespace-nowrap"
            >
              Acceso clientes
            </Link>
            <a
              href="https://wa.me/59895739105"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold leading-none text-white bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7]"
            >
              <WhatsAppIcon />
              Hablemos
            </a>
          </div>
        </div>
      </header>

      <header className="fixed top-0 left-0 right-0 z-50 md:hidden bg-[rgba(13,13,26,0.85)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)] shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="shrink-0">
            <Image
              src="/assets/logo_venturas_horizontal.png"
              alt="Venturas"
              width={120}
              height={32}
              priority
            />
          </Link>

          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((value) => !value)}
            className="flex flex-col gap-1.5 p-2"
          >
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-200 ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {open && (
          <div className="border-t border-[rgba(255,255,255,0.08)] bg-[rgba(13,13,26,0.7)] backdrop-blur-xl px-6 pt-3 pb-6">
            <nav className="flex flex-col items-center gap-5">
              {navLinks.map(({ label, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    scrollToSection(id);
                    setOpen(false);
                  }}
                  className={`relative group pb-1 ${label === "QUÉ HACEMOS" ? "whitespace-nowrap" : ""}`}
                >
                  <span
                    className={
                      activeSection === id
                        ? "text-white font-semibold"
                        : "text-white/60 font-medium"
                    }
                  >
                    {label}
                  </span>
                  {activeSection === id ? (
                    <motion.span
                      layoutId="active-indicator-mobile"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7] opacity-100 scale-x-100 transition-all duration-300"
                    />
                  ) : (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7] opacity-0 scale-x-0 transition-all duration-300" />
                  )}
                </button>
              ))}

              <Link
                href="/auth/login"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/50 hover:text-white/80 transition-colors duration-200"
              >
                Acceso clientes
              </Link>

              <a
                href="https://wa.me/59895739105"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold leading-none text-white bg-gradient-to-r from-[#7B2FF7] to-[#FF6EC7]"
              >
                <WhatsAppIcon />
                Hablemos
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
