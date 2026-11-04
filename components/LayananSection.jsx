"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const SERVICES = [
  {
    num: "01",
    category: "Foto & Retouching",
    accent: "text-magenta",
    accentVar: "var(--magenta)",
    title: "Kulit tetap hidup, hasil siap cetak.",
    desc: "Pasca-produksi kecantikan dan editorial yang menjaga tekstur alami. Warna dan tekstur dipisahkan dengan frequency separation 16-bit, luminansi diseimbangkan, lalu hasilnya diperiksa untuk layar maupun cetak.",
    outputs: [
      "Frequency separation 16-bit",
      "Clean plate & elemen mengganggu",
      "Proof CMYK dan D65",
    ],
    poster: "/desaind/poster4.png",
    alt: "Karya foto dan retouching TANS Studio",
    span: "large", // col 7
  },
  {
    num: "02",
    category: "Video & Color Grading",
    accent: "text-teal",
    accentVar: "var(--teal)",
    title: "Dari assembly sampai master akhir.",
    desc: "Pacing, ritme narasi, dan grading ACES di DaVinci Resolve. Warna dan potongan diputuskan bersama supaya emosi cerita terasa utuh.",
    outputs: [
      "Narrative assembly & ritme",
      "Grading multi-node ACES",
      "Custom LUT & multi-format export",
    ],
    poster: "/desaind/poster5.png",
    alt: "Karya video dan color grading TANS Studio",
    span: "small",
  },
  {
    num: "03",
    category: "Key Art & Desain",
    accent: "text-navy",
    accentVar: "var(--navy)",
    title: "Tipografi dan poster dengan grid presisi.",
    desc: "Sistem tipografi, key art poster teatrikal, dan tata letak publikasi dengan grid vektor yang rapi.",
    outputs: [
      "Sistem tipografi & palet",
      "Theatrical key art poster",
      "Press kit & vektor siap cetak",
    ],
    poster: "/desaind/poster6.png",
    alt: "Karya key art dan desain TANS Studio",
    span: "small",
  },
];

export default function LayananSection() {
  const sectionRef = useRef(null);
  const headRef    = useRef(null);
  const bentoRef   = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        gsap.fromTo(
          "[data-svc-head]",
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.9, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: headRef.current, start: "top 82%" },
          }
        );

        /* bento cells stagger */
        const cells = gsap.utils.toArray("[data-bento-cell]", bentoRef.current);
        if (cells.length) {
          gsap.fromTo(
            cells,
            { opacity: 0, y: 40 },
            {
              opacity: 1, y: 0,
              duration: 0.85, ease: "power3.out",
              stagger: { each: 0.1, from: "start" },
              scrollTrigger: { trigger: bentoRef.current, start: "top 80%" },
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
      id="layanan"
      ref={sectionRef}
      aria-labelledby="layanan-title"
      className="bg-section-light section-pad section-line"
    >
      {/* header */}
      <div ref={headRef} className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-svc-head className="eyebrow">
              Layanan — satu suite
            </p>
            <h2
              data-svc-head
              id="layanan-title"
              className="display mt-4 max-w-[14ch]"
            >
              Tiga disiplin.
            </h2>
          </div>
          <p
            data-svc-head
            className="lead max-w-[440px] pb-1 md:text-right"
          >
            Editing, warna, dan tipografi dikerjakan di satu meja —
            tanpa estafet antar vendor, tanpa brief yang hilang di tengah jalan.
          </p>
        </div>
      </div>

      {/* bento grid */}
      <div ref={bentoRef} className="shell mt-12 md:mt-16">
        <div className="bento-grid">
          {SERVICES.map((svc) => (
            <article
              key={svc.num}
              data-bento-cell
              className="bento-cell"
              style={{ borderTopColor: svc.accentVar }}
              aria-label={svc.category}
            >
              {/* faint background image */}
              <div className="bento-cell-img" aria-hidden="true">
                <Image
                  src={svc.poster}
                  alt=""
                  fill
                  sizes="(max-width:1024px) 95vw, 58vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>

              <div className="bento-cell-body">
                {/* top */}
                <div>
                  <span className={`category-label ${svc.accent}`}>
                    {svc.category}
                  </span>
                  <h3 className="heading-sm mt-5 max-w-[380px]">
                    {svc.title}
                  </h3>
                  <p className="body-copy mt-4 max-w-[460px]">{svc.desc}</p>
                </div>

                {/* outputs — pushed to bottom */}
                <div className="bento-outputs">
                  {svc.outputs.map((o) => (
                    <div key={o} className="bento-output-item">
                      {o}
                    </div>
                  ))}
                  <a
                    href="#kontak"
                    className="pill pill-outline mt-4 w-fit gap-2"
                  >
                    Tanya layanan ini
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
