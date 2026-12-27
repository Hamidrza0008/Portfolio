import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./typewriter.css";

import bgImg from "../assets/img/bg.png";
import circleImg from "../assets/img/circle.png";
import profileImg from "../assets/img/profile.jpeg";
import TypeWriter from "./TypeWriter";

export default function Hero() {
  const floatRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set([leftRef.current, rightRef.current], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const floatTween = gsap.to(floatRef.current, {
      y: -12,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    const staggerTargets = leftRef.current
      ? leftRef.current.querySelectorAll(".hero-stagger")
      : [];

    const leftTween = gsap.fromTo(
      staggerTargets,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      }
    );

    const rightTween = gsap.fromTo(
      rightRef.current,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
      }
    );

    // Subtle mouse parallax on desktop fine-pointer devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let removeParallax = null;
    if (isFinePointer && rightRef.current) {
      const moveX = gsap.quickTo(rightRef.current, "x", { duration: 0.5, ease: "power2.out" });
      const moveY = gsap.quickTo(rightRef.current, "y", { duration: 0.5, ease: "power2.out" });

      const onMouseMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 16;
        const ny = (e.clientY / window.innerHeight - 0.5) * 16;
        moveX(nx);
        moveY(ny);
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      removeParallax = () => window.removeEventListener("mousemove", onMouseMove);
    }

    return () => {
      floatTween.kill();
      leftTween.kill();
      rightTween.kill();
      removeParallax?.();
    };
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-[100dvh] bg-black flex items-center overflow-hidden"
    >
      {/* Subtle ambient backdrop & grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_45%,rgba(249,115,22,0.10),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgba(220,38,38,0.06),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-14 pt-20 pb-10 sm:pt-28 lg:py-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-6 sm:gap-10 lg:gap-12">
        {/* Left Column */}
        <div
          ref={leftRef}
          className="text-white max-w-xl xl:max-w-2xl space-y-3.5 sm:space-y-4 lg:space-y-5 flex flex-col items-center lg:items-start justify-center text-center lg:text-left order-2 lg:order-1 z-30 w-full"
        >
          <div className="hero-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-sm text-neutral-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            <span>Open to Full-Stack Opportunities</span>
          </div>

          <div className="hero-stagger space-y-1">
            <p className="text-xs sm:text-base tracking-widest text-neutral-400 uppercase font-medium">
              Hi, I am
            </p>
            <p className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight">
              Hamid Rza
            </p>
          </div>

          <h1 className="hero-stagger text-2xl sm:text-4xl xl:text-5xl font-black bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent min-h-[34px] sm:min-h-[54px] sm:whitespace-nowrap">
            <TypeWriter text="Full-Stack Developer" speed={90} />
          </h1>

          <p className="hero-stagger text-neutral-400 text-xs sm:text-base max-w-md sm:max-w-lg leading-relaxed px-1 sm:px-0">
            Building fast, scalable web applications with Next.js, React, Node.js,
            and modern databases — from clean UI to production APIs.
          </p>

          <div className="hero-stagger grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-3 w-full max-w-[340px] sm:max-w-none sm:w-auto pt-1">
            <button
              type="button"
              className="w-full sm:w-40 h-11 sm:h-12 inline-flex items-center justify-center gap-2 font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl transition-all duration-300 hover:shadow-[0_0_24px_rgba(249,115,22,0.45)] hover:opacity-95 cursor-pointer text-xs sm:text-base"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Hire Me</span>
              <i className="fa-solid fa-arrow-right text-[11px] sm:text-xs" aria-hidden="true" />
            </button>

            <a
              href={`${import.meta.env.BASE_URL}Hamid_Rza_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-44 h-11 sm:h-12 inline-flex items-center justify-center gap-2 font-semibold bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer text-xs sm:text-base"
            >
              <i className="fa-solid fa-download text-[11px] sm:text-xs text-orange-400" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="hero-stagger flex items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href="https://www.instagram.com/hamid___0008"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400 text-lg hover:text-pink-500 hover:border-pink-500/40 hover:bg-pink-500/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-brands fa-instagram" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/hamid-rza-76303b2a7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400 text-lg hover:text-blue-500 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-brands fa-linkedin" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Hamidrza0008"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400 text-lg hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
            </a>
          </div>

          <div className="hero-stagger flex items-center w-full max-w-[440px] p-3.5 sm:p-4 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:border-orange-500/40 hover:shadow-[0_0_24px_rgba(249,115,22,0.12)] text-left mt-1">
            <div className="flex-1 px-3 sm:px-4">
              <p className="text-lg sm:text-2xl font-black text-orange-500 sm:whitespace-nowrap">
                6+ Months
              </p>
              <p className="text-neutral-400 text-[10px] sm:text-xs font-medium uppercase tracking-wider mt-0.5 sm:whitespace-nowrap">
                Internship Experience
              </p>
            </div>
            <div className="shrink-0 px-4 sm:px-6 border-l border-white/10">
              <p className="text-lg sm:text-2xl font-black text-orange-500 whitespace-nowrap">
                10+
              </p>
              <p className="text-neutral-400 text-[10px] sm:text-xs font-medium uppercase tracking-wider mt-0.5 whitespace-nowrap">
                Projects
              </p>
            </div>
          </div>
        </div>

        {/* Right Column — Enhanced Profile Showcase */}
        <div
          ref={rightRef}
          className="relative w-full max-w-[215px] sm:max-w-[340px] lg:max-w-none flex justify-center items-center aspect-square lg:w-[370px] xl:w-[410px] shrink-0 order-1 lg:order-2 z-20 pt-1 sm:pt-6 lg:pt-0"
        >
          {/* Ambient radial glow behind avatar */}
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-orange-500/20 via-red-600/10 to-transparent blur-2xl"
          />

          <div
            ref={floatRef}
            className="relative w-full h-full flex justify-center items-center"
          >
            {/* Background decorative assets */}
            <img
              className="absolute -z-10 w-[118%] lg:w-[122%] max-w-none opacity-25 lg:opacity-35 motion-safe:animate-pulse"
              src={bgImg}
              alt=""
              aria-hidden="true"
            />
            <img
              className="absolute w-full max-w-[290px] lg:max-w-[350px] xl:max-w-[390px] opacity-15 lg:opacity-20 pointer-events-none"
              src={circleImg}
              alt=""
              aria-hidden="true"
            />

            {/* Outer rotating dashed orbital ring */}
            <div
              aria-hidden="true"
              className="absolute w-[184px] h-[184px] sm:w-[270px] sm:h-[270px] lg:w-[300px] lg:h-[300px] xl:w-[332px] xl:h-[332px] rounded-full border border-dashed border-orange-500/30 motion-safe:animate-[spin_30s_linear_infinite]"
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.9)]" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-red-500/80" />
            </div>

            {/* Secondary subtle counter-rotating ring */}
            <div
              aria-hidden="true"
              className="absolute w-[166px] h-[166px] sm:w-[246px] sm:h-[246px] lg:w-[274px] lg:h-[274px] xl:w-[304px] xl:h-[304px] rounded-full border border-white/10"
            />

            {/* Gradient-framed Profile Photo */}
            <div className="relative shrink-0 w-[148px] h-[148px] sm:w-[224px] sm:h-[224px] lg:w-[250px] lg:h-[250px] xl:w-[276px] xl:h-[276px] rounded-full p-[3px] bg-gradient-to-br from-orange-500 via-red-500/80 to-white/15 shadow-[0_0_40px_rgba(249,115,22,0.22)]">
              <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-black bg-zinc-950">
                <img
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-500 hover:scale-105"
                  src={profileImg}
                  alt="Hamid Rza"
                  width={276}
                  height={276}
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            </div>

            {/* Floating badge: Top-left code chip */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute top-6 left-2 lg:top-8 lg:left-1 items-center justify-center w-10 h-10 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-white/15 text-orange-500 shadow-lg"
            >
              <i className="fa-solid fa-code text-sm" />
            </div>

            {/* Floating badge: Top-right availability/role */}
            <div className="hidden sm:flex absolute top-8 -right-1 lg:top-10 lg:-right-2 items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950/90 backdrop-blur-md border border-white/15 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-neutral-200 whitespace-nowrap">
                MERN &amp; Next.js
              </span>
            </div>

            {/* Floating badge: Bottom-left stack/focus */}
            <div className="hidden sm:flex absolute bottom-6 left-0 lg:bottom-8 lg:-left-2 items-center gap-2 px-3.5 py-2 rounded-2xl bg-zinc-950/90 backdrop-blur-md border border-white/15 shadow-lg">
              <span className="w-7 h-7 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 text-xs">
                <i className="fa-solid fa-layer-group" aria-hidden="true" />
              </span>
              <div className="leading-tight text-left">
                <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium">
                  Focus
                </p>
                <p className="text-xs font-semibold text-white whitespace-nowrap">
                  Full-Stack Apps
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
