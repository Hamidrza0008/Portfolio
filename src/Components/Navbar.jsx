import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import BrandLogo from "./BrandLogo";

const NAV_ITEMS = ["home", "projects", "experience", "skills", "about", "education", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const isClickingRef = useRef(false);
  const observerRef = useRef(null);
  const clickTimerRef = useRef(null);
  const progressRef = useRef(null);

  const scrollToSection = (id) => {
    isClickingRef.current = true;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setOpen(false);

    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 700);
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      if (isClickingRef.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    NAV_ITEMS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observerRef.current.observe(section);
    });

    return () => {
      observerRef.current?.disconnect();
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    };
  }, []);

  // GSAP entrance animation for desktop nav
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (window.innerWidth >= 768) {
      gsap.fromTo(
        ".nav-item",
        { y: -40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Scroll progress bar at bottom of navbar
  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      if (!progressRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/5 shadow-lg">
        <div className="relative z-10 max-w-screen-xl mx-auto h-fit py-3.5 sm:py-5 flex items-center justify-between px-4 sm:px-6 md:px-14">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="cursor-pointer inline-flex items-center gap-2 sm:gap-2.5 nav-item group"
          >
            <BrandLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 drop-shadow-[0_0_12px_rgba(249,115,22,0.35)] transition-transform duration-300 group-hover:scale-105" />
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent text-xl sm:text-3xl font-bold">
              Hamid Rza
            </span>
          </button>

          <ul className="hidden md:flex items-center space-x-4 lg:space-x-7 text-white font-medium text-sm lg:text-base">
            {NAV_ITEMS.map((item) => (
              <li key={item} className="cursor-pointer nav-item">
                <button
                  type="button"
                  onClick={() => scrollToSection(item)}
                  className="relative group px-2 lg:px-3 py-1 cursor-pointer whitespace-nowrap"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-orange-500 transition-all duration-300
                      ${active === item ? "w-full" : "w-0 group-hover:w-full"}`}
                  ></span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="hidden md:block bg-orange-600 text-white h-10 w-28 rounded-3xl hover:bg-orange-700 transition-all cursor-pointer nav-item font-medium"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-orange-500 to-red-600 transition-transform duration-75"
        />
      </nav>

      {/* Kept outside <nav> so backdrop-blur never traps fixed overlays */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      ></div>

      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className={`fixed top-0 left-0 z-50 w-72 max-w-[82vw] h-[100dvh] overflow-y-auto
          bg-neutral-950/95 backdrop-blur-xl border-r border-white/15 shadow-2xl text-white p-5 pb-8 flex flex-col justify-between
          transform transition-all duration-300 md:hidden
          ${open ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 pointer-events-none"}
        `}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10">
            <div className="inline-flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8 shrink-0" />
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent text-xl font-bold">
                Hamid Rza
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-neutral-300 cursor-pointer"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>

          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => scrollToSection(item)}
              className={`w-full text-left text-base cursor-pointer transition-all px-3.5 py-2.5 rounded-xl
                ${active === item
                  ? "bg-orange-500/15 text-orange-400 font-semibold border border-orange-500/30"
                  : "text-neutral-200 hover:bg-white/10"
                }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("contact")}
          className="cursor-pointer bg-gradient-to-r from-orange-500 to-red-600 text-white w-full py-3 mt-6 rounded-xl font-semibold hover:opacity-90 transition shadow-[0_0_20px_rgba(249,115,22,0.3)]"
        >
          Hire Me
        </button>
      </aside>
    </>
  );
}
