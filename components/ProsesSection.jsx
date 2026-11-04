"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const STEPS = [
  {
    num: "01",
    title: "Brief & Arah",
    desc: "Lingkup, referensi, mood, dan tenggat dikunci sebelum frame pertama disentuh.",
    accent: "var(--magenta)",
  },
  {
    num: "02",
    title: "Assembly",
    desc: "Potongan kasar, ritme, dan keseimbangan eksposur dasar.",
    accent: "var(--teal)",
  },
  {
    num: "03",
    title: "Refine & Grade",
    desc: "Retouch level piksel dan grading multi-node di ruang ACES.",
    accent: "var(--navy)",
  },
  {
    num: "04",
    title: "Master & Deliver",
    desc: "ProRes 4444 XQ, TIFF/PNG, dan validasi profil warna akhir.",
    accent: "var(--magenta)",
  },
];

export default function ProsesSection() {
  const sectionRef = useRef(null);
  const gridRef    = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-proses-head]",
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.9, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
          }
        );

        const steps = gsap.utils.toArray("[data-step]", gridRef.current);
        if (steps.length) {
          gsap.fromTo(
            steps,
            { opacity: 0, y: 28 },
            {
              opacity: 1, y: 0,
              duration: 0.7, ease: "power3.out", stagger: 0.08,
              scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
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
      id="proses"
      ref={sectionRef}
      aria-labelledby="proses-title"
      className="bg-section-light section-pad section-line"
    >
      <div className="shell">
        {/* header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-proses-head className="eyebrow">
              Proses — raw to master
            </p>
            <h2
              data-proses-head
              id="proses-title"
              className="display mt-4 max-w-[14ch]"
            >
              Empat langkah.
            </h2>
          </div>
          <p
            data-proses-head
            className="lead max-w-[440px] pb-1 md:text-right"
          >
            Alur kerja yang sama untuk setiap proyek. Terukur, tanpa kejutan
            di menit terakhir.
          </p>
        </div>

        {/* steps */}
        <div ref={gridRef} className="process-track mt-14 md:mt-20">
          {STEPS.map((step) => (
            <article key={step.num} data-step className="process-step">
              <span
                className="process-num"
                style={{ color: step.accent }}
              >
                {step.num}
              </span>
              <h3>{step.title}</h3>
              <p className="body-copy">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
