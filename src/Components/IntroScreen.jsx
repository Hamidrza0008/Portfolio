import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const STORAGE_KEY = "portfolio_intro_seen";

export default function IntroScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    return !reduced && !seen;
  });

  const overlayRef = useRef(null);
  const badgeRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const barRef = useRef(null);
  const tlRef = useRef(null);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
    document.body.style.overflow = "";
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });
    tlRef.current = tl;

    tl.fromTo(
      badgeRef.current,
      { opacity: 0, scale: 0.85, y: 14 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
    )
      .fromTo(
        nameRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.2"
      )
      .fromTo(
        roleRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
        "-=0.25"
      )
      .fromTo(
        barRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.75, ease: "power2.inOut" },
        "-=0.15"
      )
      .to(overlayRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: "power4.inOut",
        delay: 0.1,
      });

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [visible]);

  const handleSkip = () => {
    tlRef.current?.kill();
    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.35,
      ease: "power3.inOut",
      onComplete: finishIntro,
    });
  };

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Portfolio intro"
      className="fixed inset-0 z-[200] bg-black text-white flex flex-col items-center justify-center px-6 overflow-hidden select-none"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.14),transparent_55%)]"
      />

      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
      >
        Skip
      </button>

      <div className="relative flex flex-col items-center text-center space-y-4 max-w-md w-full">
        <div
          ref={badgeRef}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center font-black text-xl tracking-tight shadow-[0_0_30px_rgba(249,115,22,0.45)]"
        >
          HR
        </div>

        <h2
          ref={nameRef}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
        >
          Hamid Rza
        </h2>

        <p
          ref={roleRef}
          className="text-sm sm:text-base font-medium tracking-widest uppercase bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent"
        >
          Full-Stack Developer
        </p>

        <div className="w-48 sm:w-56 h-[3px] bg-white/10 rounded-full overflow-hidden mt-2">
          <div
            ref={barRef}
            className="w-full h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
