"use client";

import { ArrowUp } from "lucide-react";

const NAV = [
  { label: "Karya",   href: "#karya" },
  { label: "Video",   href: "#video" },
  { label: "Layanan", href: "#layanan" },
  { label: "Proses",  href: "#proses" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak",  href: "#kontak" },
];

const TOOLKIT = [
  "DaVinci Resolve Studio",
  "Affinity Suite V2",
  "ACEScg 2.2",
  "CapCut Pro",
];

export default function Footer() {
  const scrollTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.1 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="w-full section-line"
      style={{ background: "var(--bone)" }}
    >
      <div className="shell">
        {/* ── wordmark row ── */}
        <div
          className="flex flex-col gap-6 border-b py-12 md:flex-row md:items-end md:justify-between md:py-16"
          style={{ borderColor: "rgba(0,0,0,0.08)" }}
        >
          <p
            aria-hidden="true"
            className="footer-wordmark flex flex-wrap items-baseline gap-x-4"
          >
            <span>TANS</span>
            <span style={{ color: "var(--graphite)" }}>STUDIO</span>
            <span style={{ color: "var(--magenta)" }}>.</span>
          </p>

          <a
            href="#kontak"
            onClick={(e) => handleNav(e, "#kontak")}
            className="pill pill-outline w-fit shrink-0 gap-2 whitespace-nowrap md:ml-auto"
          >
            Mulai proyek
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* ── link columns ── */}
        <div
          className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12"
        >
          {/* about blurb */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Studio</p>
            <p className="body-copy max-w-[340px]">
              Praktik pasca-produksi independen untuk color grading,
              retouching, dan key art film. Berbasis Yogyakarta, bekerja
              remote untuk klien lintas zona waktu.
            </p>
          </div>

          {/* nav */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Navigasi</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-[13px] transition-colors hover:text-magenta"
                    style={{ color: "rgba(0,0,0,0.55)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* channels */}
          <div className="lg:col-span-3">
            <p className="eyebrow mb-4">Kanal</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:sultan242600@gmail.com"
                  className="text-[13px] transition-colors hover:text-magenta"
                  style={{ color: "rgba(0,0,0,0.55)" }}
                >
                  sultan242600@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/tans.studio"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-[13px] transition-colors hover:text-magenta"
                  style={{ color: "rgba(0,0,0,0.55)" }}
                >
                  @tans.studio
                </a>
              </li>
              <li
                className="text-[13px]"
                style={{ color: "rgba(0,0,0,0.35)" }}
              >
                Yogyakarta, ID · Remote UTC+7
              </li>
            </ul>
          </div>
        </div>

        {/* ── bottom bar ── */}
        <div
          className="flex flex-col items-start justify-between gap-4 border-t py-5 sm:flex-row sm:items-center"
          style={{ borderColor: "rgba(0,0,0,0.08)" }}
        >
          <p
            className="text-[11px] uppercase tracking-[0.1em]"
            style={{ color: "var(--graphite)" }}
          >
            © 2026 TANS Studio. Semua hak dilindungi.
          </p>

          <div className="flex items-center gap-5">
            {/* toolkit tags */}
            <div
              className="hidden gap-1.5 sm:flex flex-wrap"
              aria-hidden="true"
            >
              {TOOLKIT.map((t) => (
                <span
                  key={t}
                  className="text-[10px] tracking-[0.06em] uppercase"
                  style={{ color: "rgba(0,0,0,0.3)" }}
                >
                  {t}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollTop}
              className="eyebrow flex items-center gap-2 transition-opacity hover:opacity-60"
            >
              Kembali ke atas
              <ArrowUp size={11} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
