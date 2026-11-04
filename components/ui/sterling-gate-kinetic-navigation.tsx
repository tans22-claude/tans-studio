"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Karya", href: "#karya" },
  { label: "Video", href: "#video" },
  { label: "Layanan", href: "#layanan" },
  { label: "Proses", href: "#proses" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function Component() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* menu a11y */
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); return; }
      if (e.key !== "Tab" || !menuRef.current) return;
      const els = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")
      );
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      window.__lenis?.start();
      document.removeEventListener("keydown", onKey);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (!target) return;
      if (window.__lenis) window.__lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
      else target.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const scrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 40);
  };

  return (
    <>
      {/* skip link */}
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-ink px-5 py-3 text-sm text-bone focus:not-sr-only focus:fixed focus:left-5 focus:top-5"
      >
        Lewati ke konten
      </a>

      {/* ── NAV BAR ── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bone/80 backdrop-blur-xl backdrop-saturate-150 border-b border-ink/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="nav-shell flex h-[68px] items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            onClick={scrollTop}
            className="flex items-center gap-2.5 group"
            aria-label="TANS Studio — kembali ke atas"
          >
            <span className="nav-logo-mark group-hover:bg-magenta transition-colors duration-300">
              T
            </span>
            <span className="nav-logo-wordmark">
              TANS<span className="text-graphite">&nbsp;Studio</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#kontak"
              onClick={(e) => { e.preventDefault(); scrollTo("#kontak"); }}
              className="nav-cta hidden sm:inline-flex"
            >
              Mulai proyek
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="nav-burger lg:hidden"
            >
              <span className={`nav-burger-line ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`nav-burger-line ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`nav-burger-line ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* ── FULLSCREEN MENU ── */}
      {menuOpen && (
        <div
          id="site-menu"
          ref={menuRef}
          className="menu-overlay fixed inset-0 z-40 bg-bone flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          {/* spacer for header */}
          <div className="h-[68px] shrink-0" />

          <div className="nav-shell flex flex-1 flex-col py-10">
            <nav className="flex flex-1 flex-col justify-center" aria-label="Menu">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  className="menu-link menu-nav-item group"
                  style={{ animationDelay: `${60 + i * 40}ms` }}
                >
                  <span className="menu-nav-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="menu-nav-label">{link.label}</span>
                  <span aria-hidden="true" className="menu-nav-arrow group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">↗</span>
                </a>
              ))}
            </nav>

            <div className="mt-10 pt-8 border-t border-ash grid grid-cols-2 gap-6 md:grid-cols-3">
              <div>
                <p className="eyebrow mb-2">Studio</p>
                <p className="text-[14px] leading-relaxed text-graphite">
                  Yogyakarta, ID<br />Remote · UTC+7
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">Kontak</p>
                <a
                  href="mailto:sultan242600@gmail.com"
                  className="text-[14px] text-ink hover:text-magenta transition-colors"
                >
                  sultan242600@gmail.com
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2">Tersedia</p>
                <p className="text-[14px] text-graphite">Proyek 2026</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
