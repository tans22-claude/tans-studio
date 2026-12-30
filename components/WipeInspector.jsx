"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const VIDEO_SRC = "/videos/vidio/1231-1.mp4";

export default function WipeInspector() {
  const sectionRef = useRef(null);
  const stageRef   = useRef(null);
  const gradeRef   = useRef(null);
  const logRef     = useRef(null);
  const [position, setPosition] = useState(50);

  /* video sync */
  useEffect(() => {
    const grade = gradeRef.current;
    const log   = logRef.current;
    const stage = stageRef.current;
    if (!grade || !log || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const showStill = () => {
      [grade, log].forEach((v) => {
        v.pause();
        if (v.readyState >= 1 && v.currentTime === 0) v.currentTime = 0.001;
      });
    };

    const sync = () => {
      if (
        !reduced.matches &&
        log.readyState >= 2 &&
        !log.seeking &&
        Math.abs(log.currentTime - grade.currentTime) > 0.12
      ) {
        log.currentTime = grade.currentTime;
      }
    };

    const play = () => {
      if (reduced.matches) { showStill(); return; }
      [grade, log].forEach((v) => { const p = v.play(); if (p) p.catch(() => {}); });
    };

    const pause = () => { grade.pause(); log.pause(); };

    const obs = new IntersectionObserver(
      ([e]) => { visible = e.isIntersecting; visible ? play() : pause(); },
      { threshold: 0.25 }
    );

    const onMotion = () => { if (reduced.matches) showStill(); else if (visible) play(); };

    obs.observe(stage);
    grade.addEventListener("timeupdate", sync);
    grade.addEventListener("seeked", sync);
    grade.addEventListener("loadedmetadata", () => { sync(); if (reduced.matches) showStill(); });
    reduced.addEventListener("change", onMotion);

    if (reduced.matches && grade.readyState >= 1) showStill();

    return () => {
      obs.disconnect();
      grade.removeEventListener("timeupdate", sync);
      grade.removeEventListener("seeked", sync);
      reduced.removeEventListener("change", onMotion);
      pause();
    };
  }, []);

  /* scroll reveal */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        gsap.fromTo(
          "[data-compare-head]",
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 0.9, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
          }
        );

        /* stage reveal */
        if (stageRef.current) {
          gsap.fromTo(
            stageRef.current,
            { opacity: 0, y: 28 },
            {
              opacity: 1, y: 0,
              duration: 0.9, ease: "power3.out",
              scrollTrigger: { trigger: stageRef.current, start: "top 85%" },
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
      id="color"
      ref={sectionRef}
      aria-labelledby="compare-title"
      className="bg-section-light section-pad section-line"
    >
      <div className="shell">
        {/* header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-compare-head className="eyebrow">
              Color pipeline
            </p>
            <h2
              data-compare-head
              id="compare-title"
              className="display mt-4 max-w-[12ch]"
            >
              Lihat bedanya.
            </h2>
          </div>
          <p
            data-compare-head
            className="lead max-w-[420px] pb-1 md:text-right"
          >
            Log mentah di satu sisi, hasil grading ACES di sisi lain.
            Geser untuk membandingkan frame demi frame.
          </p>
        </div>

        {/* compare stage */}
        <div className="mt-12 md:mt-16">
          <div
            ref={stageRef}
            className="compare-stage"
            style={{ "--p": `${position}%` }}
          >
            {/* graded — right side (base layer) */}
            <video
              ref={gradeRef}
              src={VIDEO_SRC}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Cuplikan Nocturne Chronicles — hasil grading ACES"
            />

            {/* log — left side (clip overlay) */}
            <div className="compare-before" aria-hidden="true">
              <video
                ref={logRef}
                src={VIDEO_SRC}
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>

            <span className="compare-line"  aria-hidden="true" />
            <span className="compare-handle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M6 9H2M16 9h-4M6 6 3 9l3 3M12 6l3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className="compare-label compare-label--left">Log / Mono</span>
            <span className="compare-label compare-label--right">Grade / ACES</span>

            <input
              className="compare-input"
              type="range"
              min="0"
              max="100"
              step="1"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Geser untuk membandingkan log dan grade"
              aria-valuetext={`${position}% log, ${100 - position}% grade`}
            />
          </div>

          {/* caption bar */}
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-ash/40 pt-4">
            <span className="eyebrow">
              Nocturne Chronicles — DaVinci Resolve Studio / ACES 1.3
            </span>
            <span className="eyebrow tabular-nums">
              {String(position).padStart(2, "0")} /{" "}
              {String(100 - position).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* annotation */}
        <p className="body-copy mt-6 max-w-[640px]">
          Log mentah → grade ACES: kontras diatur ulang, highlight dijaga,
          warna kulit dikunci di rentang yang natural. Pipeline dikerjakan
          di DaVinci Resolve Studio dengan color space ACEScg 2.2.
        </p>
      </div>
    </section>
  );
}
