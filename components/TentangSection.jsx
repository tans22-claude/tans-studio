"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const PILLARS = [
  {
    title: "Presisi",
    desc: "Pipeline ACES menjaga warna tetap akurat dari monitor ke master.",
  },
  {
    title: "Ritme",
    desc: "Potongan, musik, dan emosi narasi diselaraskan sampai terasa utuh.",
  },
  {
    title: "Akses",
    desc: "Komunikasi langsung dengan editor dari potongan awal sampai final.",
  },
];

const TOOLKIT = [
  "DaVinci Resolve Studio 19.1",
  "Affinity Suite V2",
  "CapCut Pro",
  "ACEScg 2.2",
];

export default function TentangSection() {
  const sectionRef  = useRef(null);
  const portraitRef = useRef(null);
  const frameRef    = useRef(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* text reveals */
        gsap.fromTo(
          "[data-about-el]",
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0,
            duration: 0.85, ease: "power3.out", stagger: 0.07,
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
          }
        );

        /* photo clip reveal */
        if (frameRef.current) {
          gsap.fromTo(
            frameRef.current,
            { clipPath: "inset(100% 0 0 0)" },
            {
              clipPath: "inset(0% 0 0 0)",
              duration: 1.1, ease: "power3.inOut",
              scrollTrigger: { trigger: frameRef.current, start: "top 84%" },
            }
          );
        }

        /* portrait scale */
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.25, ease: "power3.out",
              scrollTrigger: { trigger: frameRef.current, start: "top 84%" },
            }
          );

          /* subtle scroll parallax on portrait */
          gsap.fromTo(
            portraitRef.current,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        /* values */
        gsap.fromTo(
          "[data-value]",
          { opacity: 0, y: 24 },
          {
            opacity: 1, y: 0,
            duration: 0.7, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: "[data-values-wrap]", start: "top 86%" },
          }
        );

        /* toolkit */
        const tk = sectionRef.current?.querySelector("[data-toolkit]");
        if (tk) {
          gsap.fromTo(
            tk,
            { opacity: 0, y: 20 },
            {
              opacity: 1, y: 0,
              duration: 0.75, ease: "power3.out",
              scrollTrigger: { trigger: tk, start: "top 88%" },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="tentang"
      ref={sectionRef}
      aria-labelledby="studio-title"
      className="bg-section-light section-pad section-line"
    >
      <div className="shell">
        {/* ── two-col: copy + portrait ── */}
        <div className="grid gap-16 md:grid-cols-12 md:items-center md:gap-12">
          {/* copy */}
          <div className="md:col-span-6">
            <p data-about-el className="eyebrow">Tentang studio</p>

            <h2
              data-about-el
              id="studio-title"
              className="display mt-4 max-w-[12ch]"
            >
              Warna sebagai bahasa.
            </h2>

            <p data-about-el className="lead mt-8 max-w-[520px]">
              TANS Studio adalah praktik pasca-produksi independen di Yogyakarta.
              Tidak ada account manager, tidak ada brief yang berpindah tangan.
            </p>

            <p data-about-el className="body-copy mt-5 max-w-[520px]">
              Fokus pada color grading, retouching, dan key art. Dari materi
              mentah sampai master akhir, warna dan tekstur dijaga tetap
              konsisten di setiap layar. Studio ini bekerja dengan sineas,
              fotografer, dan brand dari berbagai zona waktu.
            </p>

            {/* facts */}
            <dl data-about-el className="about-facts">
              {[
                ["Based in", "Yogyakarta, ID"],
                ["Focus", "Color / Retouch / Key art"],
                ["Availability", "Terbuka untuk proyek 2026"],
              ].map(([dt, dd]) => (
                <div key={dt}>
                  <dt className="eyebrow">{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* portrait */}
          <figure className="relative w-full md:col-span-6">
            <div
              ref={frameRef}
              className="relative aspect-[4/5] w-full overflow-hidden"
              style={{ background: "var(--powder)" }}
            >
              {!photoFailed ? (
                <div
                  ref={portraitRef}
                  className="absolute inset-x-0"
                  style={{ top: "-8%", bottom: "-8%" }}
                >
                  <Image
                    src="/bg/profile.png"
                    alt="Di balik meja TANS Studio"
                    fill
                    sizes="(max-width:1024px) 92vw, 45vw"
                    className="object-cover"
                    style={{ objectPosition: "center 30%" }}
                    onError={() => setPhotoFailed(true)}
                  />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-7xl font-light leading-none"
                    style={{ color: "rgba(0,0,0,0.15)" }}
                  >
                    TS
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 border-t pt-3" style={{ borderColor: "rgba(0,0,0,0.1)" }}>
              <span className="eyebrow">Di balik meja / 2026</span>
              <span className="flex gap-1.5" aria-hidden="true">
                {["var(--powder)", "var(--mint)", "var(--candy)", "var(--signal)"].map((c) => (
                  <span key={c} style={{ width: 10, height: 10, background: c, display: "block" }} />
                ))}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* ── values ── */}
        <div data-values-wrap className="studio-values">
          {PILLARS.map((p) => (
            <div key={p.title} data-value className="studio-value">
              <h3>{p.title}</h3>
              <p className="body-copy">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* ── toolkit ── */}
        <div data-toolkit className="mt-16 md:mt-20">
          <p className="eyebrow">Toolkit</p>
          <div
            className="toolkit"
            role="list"
            aria-label="Toolkit studio"
          >
            {TOOLKIT.map((t) => (
              <span key={t} role="listitem" className="tool-pill">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
