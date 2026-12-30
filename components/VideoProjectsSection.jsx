"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { VIDEO_PROJECTS } from "@/lib/video-projects";

/* ── single video card ─────────────────────── */
function VideoCard({ project }) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (project.placeholder || failed) return;
    const video = videoRef.current;
    if (!video) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = video.play();
            if (p) p.catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    obs.observe(video);
    return () => { obs.disconnect(); video.pause(); };
  }, [project.placeholder, failed]);

  if (project.placeholder) {
    return (
      <div
        className="video-placeholder"
        role="img"
        aria-label={`${project.title}: segera hadir`}
      >
        <span className="video-placeholder-num" aria-hidden="true">
          {project.index}
        </span>
        <span className="caption uppercase tracking-[0.06em]">Segera hadir</span>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-navy px-6 text-center">
        <span className="eyebrow" style={{ color: "rgba(255,254,247,0.4)" }}>
          Media unavailable
        </span>
        <span className="text-bone text-[15px]">{project.title}</span>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={project.src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`Cuplikan ${project.title}`}
      onError={() => setFailed(true)}
    />
  );
}

/* ── section ───────────────────────────────── */
export default function VideoProjectsSection() {
  const sectionRef = useRef(null);
  const headRef    = useRef(null);
  const reelRef    = useRef(null);
  const cardsRef   = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        gsap.fromTo(
          "[data-video-head]",
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.9, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: headRef.current, start: "top 82%" },
          }
        );

        /* showreel scale-in */
        if (reelRef.current) {
          gsap.fromTo(
            reelRef.current,
            { scale: 0.96, opacity: 0 },
            {
              scale: 1, opacity: 1,
              duration: 1.1, ease: "power3.out",
              scrollTrigger: { trigger: reelRef.current, start: "top 85%" },
            }
          );
        }

        /* cards */
        const cards = gsap.utils.toArray("[data-video-card]", cardsRef.current);
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 36 },
            {
              opacity: 1, y: 0,
              duration: 0.8, ease: "power3.out", stagger: 0.12,
              scrollTrigger: { trigger: cardsRef.current, start: "top 82%" },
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
      id="video"
      ref={sectionRef}
      aria-labelledby="video-title"
      className="bg-section-dark section-pad section-line"
    >
      {/* ── section header ── */}
      <div ref={headRef} className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-video-head className="eyebrow">
              Showreel — motion archive
            </p>
            <h2
              data-video-head
              id="video-title"
              className="display mt-4 max-w-[14ch] text-bone"
            >
              Showreel 2026.
            </h2>
          </div>
          <p
            data-video-head
            className="lead max-w-[420px] pb-1 md:text-right"
            style={{ color: "rgba(255,254,247,0.7)" }}
          >
            Potongan terbaik dari meja edit — grading malam, retouching
            editorial, key art dalam gerak.
          </p>
        </div>
      </div>

      {/* ── showreel full-width ── */}
      <div ref={reelRef} className="mt-10 md:mt-14 shell">
        <div className="showreel-wrap">
          <video
            src="/videos/hero.mp4"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            aria-label="Showreel TANS Studio 2026 — color grading dan key art"
          />
          <div className="showreel-caption">
            <span className="eyebrow">TANS Studio — 2026</span>
            <span className="eyebrow">Yogyakarta, ID</span>
          </div>
        </div>
      </div>

      {/* ── video cards ── */}
      <div ref={cardsRef} className="shell mt-16 md:mt-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-10">
          {VIDEO_PROJECTS.map((project) => (
            <article key={project.id} data-video-card>
              <div className="video-preview">
                <VideoCard project={project} />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <span
                  className={`category-label ${
                    project.accent === "teal" ? "text-mint" : "text-candy"
                  }`}
                >
                  {project.category}
                </span>
                <span className="eyebrow">{project.year}</span>
              </div>

              <h3
                className="heading-sm mt-3"
                style={{ color: "var(--bone)" }}
              >
                {project.title}
              </h3>
              <p
                className="body-copy mt-3 max-w-[480px]"
                style={{ color: "rgba(255,254,247,0.6)" }}
              >
                {project.description}
              </p>
              <p
                className="eyebrow mt-6"
                style={{ color: "rgba(255,254,247,0.35)" }}
              >
                {project.year} — {project.role} — 16:9 / stereo
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
