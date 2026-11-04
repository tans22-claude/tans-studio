"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const EMAIL = "sultan242600@gmail.com";

const CHANNELS = [
  { label: "Email",     value: EMAIL,            href: `mailto:${EMAIL}` },
  { label: "Instagram", value: "@tans.studio",   href: "https://instagram.com/tans.studio" },
  { label: "Lokasi",    value: "Yogyakarta, ID / Remote UTC+7" },
];

export default function KontakSection() {
  const sectionRef  = useRef(null);
  const dialogRef   = useRef(null);
  const closeRef    = useRef(null);
  const triggerRef  = useRef(null);
  const formRef     = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* scroll reveal */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-kontak-el]",
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0,
            duration: 0.85, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  /* modal a11y */
  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKey = (e) => {
      if (e.key === "Escape") { setModalOpen(false); return; }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const els = Array.from(
        dialogRef.current.querySelectorAll(
          "a[href],button:not([disabled]),input,select,textarea"
        )
      ).filter((el) => el.offsetParent !== null);
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
      triggerRef.current?.focus?.({ preventScroll: true });
    };
  }, [modalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data    = new FormData(e.currentTarget);
    const name    = String(data.get("name")   || "").trim();
    const email   = String(data.get("email")  || "").trim();
    const type    = String(data.get("type")   || "");
    const detail  = String(data.get("detail") || "").trim();
    const subject = encodeURIComponent(`Proyek baru — ${name || "TANS Studio"}`);
    const body    = encodeURIComponent(
      `Nama / Rumah Produksi: ${name}\nEmail: ${email}\nKategori: ${type}\n\nDetail proyek:\n${detail}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    window.setTimeout(() => {
      setModalOpen(false);
      setSubmitted(false);
      formRef.current?.reset();
    }, 1600);
  };

  const openModal = (e) => {
    triggerRef.current = e.currentTarget;
    setModalOpen(true);
  };

  return (
    <>
      <section
        id="kontak"
        ref={sectionRef}
        aria-labelledby="kontak-title"
        className="bg-section-dark section-pad section-line"
      >
        <div className="shell">
          {/* headline */}
          <p data-kontak-el className="eyebrow">
            Kontak — buka sesi
          </p>

          <h2
            data-kontak-el
            id="kontak-title"
            className="display mt-4 max-w-[12ch] text-bone"
          >
            Punya visi?
          </h2>

          <p
            data-kontak-el
            className="lead mt-7 max-w-[600px]"
            style={{ color: "rgba(255,254,247,0.75)" }}
          >
            Tersedia untuk proyek komersial, film independen, dan kolaborasi
            retouching editorial di 2026. Ceritakan format, durasi, dan target
            rilis. Biasanya saya balas dalam 24 jam.
          </p>

          {/* CTAs */}
          <div
            data-kontak-el
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={openModal}
              className="pill gap-2"
              style={{
                background: "var(--bone)",
                borderColor: "var(--bone)",
                color: "var(--ink)",
              }}
            >
              Form proyek
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="pill pill--light gap-2"
              style={{
                background: "transparent",
                borderColor: "rgba(255,254,247,0.3)",
                color: "var(--bone)",
              }}
            >
              Kirim email
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com/tans.studio"
              rel="noopener noreferrer"
              target="_blank"
              className="pill pill--light gap-2"
              style={{
                background: "transparent",
                borderColor: "rgba(255,254,247,0.3)",
                color: "var(--bone)",
              }}
            >
              Instagram
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* channels */}
          <dl data-kontak-el className="contact-meta" style={{ borderColor: "rgba(255,254,247,0.12)" }}>
            {CHANNELS.map((ch) => (
              <div key={ch.label}>
                <dt className="eyebrow">{ch.label}</dt>
                <dd style={{ color: "rgba(255,254,247,0.85)" }}>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      rel={ch.href.startsWith("http") ? "noopener" : undefined}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      style={{ color: "inherit" }}
                      className="hover:text-candy transition-colors"
                    >
                      {ch.value}
                    </a>
                  ) : (
                    ch.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Modal ── */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto p-4 sm:p-8"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(12px)" }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="relative w-full max-w-lg border p-6 sm:p-8"
              style={{ background: "var(--bone)", borderColor: "rgba(0,0,0,0.1)" }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {/* modal header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Brief awal</p>
                  <h3 id="modal-title" className="heading-sm mt-2">
                    Cakupan proyek
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup form proyek"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-ink hover:bg-ink hover:text-bone"
                  style={{ borderColor: "rgba(0,0,0,0.2)", color: "var(--graphite)" }}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>

              {!submitted ? (
                <form ref={formRef} onSubmit={handleSubmit} className="mt-7 space-y-5">
                  {[
                    { id: "cf-name",   name: "name",   type: "text",  label: "Nama / Rumah Produksi", placeholder: "Nama Anda",         required: true },
                    { id: "cf-email",  name: "email",  type: "email", label: "Email",                 placeholder: "nama@domain.com",   required: true },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="eyebrow mb-2 block">{f.label}</label>
                      <input
                        id={f.id} name={f.name} type={f.type}
                        required={f.required} placeholder={f.placeholder}
                        className="form-field"
                      />
                    </div>
                  ))}

                  <div>
                    <label htmlFor="cf-type" className="eyebrow mb-2 block">Kategori</label>
                    <select id="cf-type" name="type" className="form-field">
                      <option>Video &amp; Color Grading</option>
                      <option>Photo Retouching</option>
                      <option>Key Art &amp; Desain</option>
                      <option>Paket Lengkap</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cf-detail" className="eyebrow mb-2 block">Detail Proyek</label>
                    <textarea
                      id="cf-detail" name="detail" rows={3}
                      placeholder="Format kamera, durasi, target rilis..."
                      className="form-field resize-none"
                    />
                  </div>

                  <button type="submit" className="pill pill-outline w-full gap-2">
                    Siapkan draft email
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>

                  <p className="text-center text-[11px] leading-relaxed text-graphite">
                    Tombol ini membuka aplikasi email dengan brief yang sudah terisi.
                    Tidak ada data yang dikirim ke server.
                  </p>
                </form>
              ) : (
                <div
                  className="flex flex-col items-center gap-3 py-14 text-center"
                  aria-live="polite"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: "var(--magenta)" }}
                    aria-hidden="true"
                  />
                  <p className="heading-sm">Draft disiapkan.</p>
                  <p className="max-w-[280px] text-[14px] leading-relaxed text-graphite">
                    Selesaikan pengiriman dari aplikasi email Anda. Studio akan
                    membalas dalam 24 jam.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
