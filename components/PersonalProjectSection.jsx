"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { FEATURED_POSTERS } from "@/lib/posters";

/* Stats row data */
const STATS = [
  { num: "3", label: "Disiplin, satu meja kerja" },
  { num: "< 24h", label: "Estimasi balasan" },
  { num: "UTC+7", label: "Remote untuk klien lintas zona" },
  { num: "2026", label: "Terbuka untuk proyek baru" },
];

export default function PersonalProjectSection() {
  const sectionRef = useRef(null);
  const headRef    = useRef(null);
  const gridRef    = useRef(null);
  const statsRef   = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ── header reveal ── */
        const headEls = gsap.utils.toArray("[data-work-head]", headRef.current);
        if (headEls.length) {
          gsap.fromTo(
            headEls,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: headRef.current,
                start: "top 82%",
              },
            }
          );
        }

        /* ── poster cards stagger reveal ── */
        const cards = gsap.utils.toArray("[data-work-card]", gridRef.current);
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              stagger: {
                each: 0.1,
                from: "start",
              },
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 80%",
              },
            }
          );
        }

        /* ── stats counter reveal ── */
        const statCells = gsap.utils.toArray("[data-stat]", statsRef.current);
        if (statCells.length) {
          gsap.fromTo(
            statCells,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.07,
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top 88%",
              },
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
      id="karya"
      ref={sectionRef}
      aria-labelledby="work-title"
      className="bg-section-light section-pad section-line"
    >
      {/* ── Section header ── */}
      <div ref={headRef} className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-work-head className="eyebrow">
              Karya terpilih
            </p>
            <h2
              data-work-head
              id="work-title"
              className="display mt-4 max-w-[14ch]"
            >
              Arsip 2024–2026.
            </h2>
          </div>
          <p
            data-work-head
            className="lead max-w-[440px] pb-1 md:text-right"
          >
            Key art, editorial, dan eksperimen visual dari meja kerja TANS Studio.
          </p>
        </div>
      </div>

      {/* ── Poster grid ── */}
      <div ref={gridRef} className="shell mt-14 md:mt-20">
        <div className="work-grid">
          {FEATURED_POSTERS.map((poster) => (
            <article
              key={poster.id}
              data-work-card
              className="work-card"
              aria-label={poster.title}
            >
              <div className="work-card-media">
                <Image
                  src={poster.src}
                  alt={poster.alt || poster.title}
                  fill
                  sizes="(max-width:600px) 95vw, (max-width:900px) 48vw, 31vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex items-center justify-center">
          <a href="#kontak" className="pill-outline pill gap-2">
            Diskusikan proyek Anda
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div ref={statsRef} className="mt-20 md:mt-28">
        <div className="stats-row">
          {STATS.map((s) => (
            <div key={s.label} data-stat className="stat-cell">
              <p className="stat-num">{s.num}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
