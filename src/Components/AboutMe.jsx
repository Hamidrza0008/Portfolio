import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const quickFacts = [
  {
    icon: "fa-location-dot",
    label: "Location",
    value: "Mumbai, India",
  },
  {
    icon: "fa-graduation-cap",
    label: "Education",
    value: "B.Tech CSE (CSMU)",
  },
  {
    icon: "fa-briefcase",
    label: "Experience",
    value: "6+ Months Industry",
  },
  {
    icon: "fa-rocket",
    label: "Shipped",
    value: "5 Full-Stack Apps",
  },
  {
    icon: "fa-users",
    label: "Teamwork",
    value: "5–10 Dev Teams",
  },
  {
    icon: "fa-layer-group",
    label: "Core Stack",
    value: "Next.js, MERN & MySQL",
  },
];

export default function AboutMe() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set([leftRef.current, rightRef.current], { opacity: 1, x: 0 });
      return;
    }

    const bentoTiles = leftRef.current
      ? leftRef.current.querySelectorAll(".bento-fact")
      : [];

    const leftAnim = gsap.fromTo(
      leftRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.7, ease: "power3.out", paused: true, clearProps: "transform" }
    );

    const bentoAnim = gsap.fromTo(
      bentoTiles,
      { opacity: 0, scale: 0.92, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "back.out(1.4)", paused: true, delay: 0.15, clearProps: "transform" }
    );

    const rightAnim = gsap.fromTo(
      rightRef.current,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 0.75, ease: "power3.out", paused: true, clearProps: "transform" }
    );

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === leftRef.current) {
              leftAnim.play();
              bentoAnim.play();
            }
            if (entry.target === rightRef.current) rightAnim.play();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);

    return () => {
      observer.disconnect();
      leftAnim.kill();
      bentoAnim.kill();
      rightAnim.kill();
    };
  }, []);

  return (
    <section
      className="bg-black text-white w-full scroll-mt-20 py-12 sm:py-16 flex flex-col justify-center overflow-hidden"
      id="about"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-14 w-full">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
            About Me
          </h2>
          <div className="h-1 w-16 bg-orange-500 mx-auto mt-2 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-14 w-full">
          {/* Left Column — Developer Bento Quick-Facts */}
          <div
            ref={leftRef}
            className="w-full lg:w-[440px] shrink-0 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-[0_0_30px_rgba(249,115,22,0.08)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 sm:pb-4">
              <div>
                <p className="text-[11px] sm:text-xs uppercase tracking-widest text-orange-400 font-semibold">
                  Snapshot
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  Developer Profile
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="bento-fact p-3 sm:p-3.5 rounded-2xl bg-black/50 border border-white/10 hover:border-orange-500/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 text-orange-400 text-[10px] sm:text-xs font-medium">
                    <i className={`fa-solid ${fact.icon}`} aria-hidden="true" />
                    <span className="uppercase tracking-wider text-neutral-400 truncate">
                      {fact.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-white mt-1 sm:mt-1.5 leading-snug">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Narrative Bio */}
          <div
            ref={rightRef}
            className="w-full lg:max-w-2xl flex flex-col justify-center space-y-5 text-center lg:text-left"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              I'm a <span className="text-orange-400">Full-Stack Developer</span> based in Mumbai.
            </h3>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I'm a final-year B.Tech Computer Science and Engineering student at Chhatrapati Shivaji Maharaj University (CSMU) with <strong>6+ months</strong> of hands-on industry experience building and deploying scalable, user-focused web applications.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I specialize in full-stack development using <strong>Next.js</strong>, <strong>React.js</strong>, <strong>Node.js</strong>, <strong>Express.js</strong>, <strong>MongoDB</strong>, <strong>MySQL</strong>, and <strong>Tailwind CSS</strong> — paired with secure authentication systems including <strong>JWT</strong>, <strong>HTTP-only Cookies</strong>, <strong>Google OAuth 2.0</strong>, <strong>Email OTP Verification</strong>, and <strong>RBAC</strong>.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Experienced in delivering <strong>5 full-stack projects</strong> and collaborating with cross-functional teams of <strong>5–10 developers</strong>, I handle everything from responsive UI design and RESTful APIs to database modeling, testing, and production deployments on <strong>Vercel</strong> and <strong>Render</strong>.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row justify-center lg:justify-start items-center gap-3 pt-2">
              <button
                type="button"
                className="w-full sm:w-36 h-11 sm:h-12 font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:opacity-90 cursor-pointer text-sm sm:text-base"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Hire Me
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Hamid_Rza_Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-40 h-11 sm:h-12 flex items-center justify-center font-semibold bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 transition-colors duration-300 cursor-pointer text-sm sm:text-base"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
