import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    company: "ZA Charity Feed Foundation",
    role: "Full Stack Developer Intern",
    duration: "July 15, 2026 — Present (6+ Months)",
    current: true,
    responsibilities: [
      "Built and delivered 5 full-stack web applications using Next.js, React.js, Node.js, Express.js, and MongoDB in a professional development environment.",
      "Developed and integrated responsive frontend interfaces, RESTful backend APIs, database models, and secure authentication systems (JWT, HTTP-only cookies, Google OAuth 2.0, OTP & RBAC).",
      "Collaborated with a cross-functional team of 5–10 developers to coordinate tasks, communicate technical requirements, and streamline development workflows.",
      "Executed end-to-end feature implementation, API integration, Cloudinary media management, Postman testing, debugging, and production deployment on Vercel & Render.",
    ],
  },
];

export default function Experience() {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const cardsRef = useRef([]);
  const trackRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const timeline = timelineRef.current;
    const cards = cardsRef.current.filter(Boolean);

    const updateLineHeight = () => {
      const lastCard = cards[cards.length - 1];
      if (!timeline || !lastCard) return;
      const timelineRect = timeline.getBoundingClientRect();
      const lastCardRect = lastCard.getBoundingClientRect();
      // Stop the line exactly at the center of the last node's icon (top-0, w-10 h-10)
      const iconCenter = lastCardRect.top - timelineRect.top + 20;
      const height = Math.max(iconCenter - 8, 0); // 8px accounts for the track's top-2 offset
      if (trackRef.current) trackRef.current.style.height = `${height}px`;
      if (lineRef.current) lineRef.current.style.height = `${height}px`;
    };

    updateLineHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateLineHeight();
      ScrollTrigger.refresh();
    });
    if (timeline) resizeObserver.observe(timeline);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, x: 0 });
      gsap.set(lineRef.current, { scaleY: 1 });
      return () => resizeObserver.disconnect();
    }

    const cardTween = gsap.fromTo(
      cards,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    gsap.set(lineRef.current, { scaleY: 0, transformOrigin: "top" });
    const lineTween = gsap.to(lineRef.current, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top 75%",
        end: "bottom 65%",
        scrub: 0.5,
      },
    });

    const icons = timeline ? timeline.querySelectorAll(".timeline-node-icon") : [];
    const iconTween = gsap.fromTo(
      icons,
      { scale: 0.6, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      resizeObserver.disconnect();
      cardTween.scrollTrigger?.kill();
      lineTween.scrollTrigger?.kill();
      iconTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div
      id="experience"
      ref={containerRef}
      className="bg-black text-white w-full scroll-mt-20 px-4 sm:px-6 md:px-14 py-12 sm:py-16 overflow-hidden"
    >
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
          Experience
        </h2>
        <p className="text-white text-center pt-2 sm:pt-3 max-w-2xl mx-auto text-xs sm:text-base opacity-90">
          Hands-on experience building and shipping production-ready full-stack applications.
        </p>
      </div>

      <div className="max-w-4xl mx-auto relative" ref={timelineRef}>
        <div
          ref={trackRef}
          className="absolute left-[15px] sm:left-6 top-2 w-[2px] bg-white/10"
        ></div>
        <div
          ref={lineRef}
          className="absolute left-[15px] sm:left-6 top-2 w-[2px] bg-gradient-to-b from-orange-500 to-red-600"
        ></div>

        {experienceData.map((exp, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="relative pl-11 sm:pl-16 pb-4"
          >
            <div className="timeline-node-icon absolute left-0 top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black border-2 border-orange-500 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              <i className="fa-solid fa-briefcase text-orange-500 text-xs sm:text-sm"></i>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-8 transition-all duration-300 hover:border-orange-500/40 hover:bg-white/10 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 mb-4">
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-orange-400">{exp.role}</h3>
                  <p className="text-gray-300 text-sm sm:text-base font-medium mt-0.5 sm:mt-1">{exp.company}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] sm:text-sm font-semibold text-gray-300 bg-white/5 border border-white/10 px-3 py-1 sm:py-1.5 rounded-full sm:whitespace-nowrap w-fit">
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shrink-0"></span>
                  )}
                  <span>{exp.duration}</span>
                </span>
              </div>

              <ul className="space-y-2.5">
                {exp.responsibilities.map((item, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-base text-gray-300 leading-relaxed">
                    <i className="fa-solid fa-check text-orange-500 text-[10px] sm:text-xs mt-1.5 shrink-0"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
