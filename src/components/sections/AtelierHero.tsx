"use client";

import { useEffect, useRef, useState } from "react";

export default function AtelierHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const attemptPlay = (video: HTMLVideoElement, reduced: boolean) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.playbackRate = 0.85;

    if (reduced) {
      video.pause();
    } else if (video.paused) {
      video.play().catch(() => {
        // Autoplay fallback handled by poster attribute
      });
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (videoRef.current) {
        attemptPlay(videoRef.current, reduced);
      }
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-black text-white"
    >
      {/* Edge-to-Edge Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        width={1920}
        height={1080}
        poster="/images/hero-luxury1.jpg"
        onLoadedMetadata={() => {
          if (videoRef.current) {
            attemptPlay(videoRef.current, prefersReducedMotion);
          }
        }}
        onCanPlay={() => {
          if (videoRef.current) {
            attemptPlay(videoRef.current, prefersReducedMotion);
          }
        }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/vidios/atelier-hero.mp4" type="video/mp4" />
      </video>

      {/* Chiaroscuro Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45 pointer-events-none"
      />

      {/* Bottom-Third Editorial Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24 flex flex-col justify-end">
        <div className="max-w-3xl">
          {/* Eyebrow Label */}
          <p className="font-ui text-[12px] font-light uppercase tracking-[2.5px] text-white/80 mb-4">
            PERSONAL ENERGY DESIGNERS
          </p>

          {/* Display Headline */}
          <h1 className="font-display-atelier text-[40px] md:text-[70px] font-light uppercase leading-[1.08] tracking-[2.5px] text-white mb-5">
            DISCOVER YOUR ENERGY
          </h1>

          {/* Philosophy Subline + Thai Subtitle */}
          <p className="font-display text-lg md:text-2xl font-light italic text-white/90 tracking-wide mb-2">
            Because true luxury is living in alignment with who you are.
          </p>
          <p className="font-thai text-[14px] md:text-[15px] font-light text-white/80 leading-relaxed mb-9 max-w-xl">
            ศิลปะแห่งการออกแบบพลังงานเฉพาะบุคคล เพื่อความสอดคล้องจากภายในสู่ความสง่างามที่แท้จริง
          </p>

          {/* Ghost Pill CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-[30px] bg-transparent border border-white text-white font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore the Journey
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-[99px] bg-transparent border border-white text-white font-ui text-[12px] font-normal uppercase tracking-[2px] transition-colors duration-300 hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Request Viewing
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Vertical Scroll Cue (Bottom Right) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex flex-col items-center gap-3 absolute bottom-10 right-8 md:right-12 z-10 pointer-events-none"
      >
        <span className="font-ui text-[10px] font-light uppercase tracking-[2.5px] text-white/70 [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="w-px h-12 bg-white/30" />
      </div>
    </section>
  );
}
