import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    degree: "Secondary (10th) — CBSE",
    duration: "Completed in 2021",
    score: "72%",
  },
  {
    degree: "Higher Secondary (12th) — CBSE",
    duration: "Completed in 2023",
    score: "70%",
  },
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
    institution: "Chhatrapati Shivaji Maharaj University (CSMU)",
    duration: "2023 — Present",
    score: "CGPA: 7.0+",
    note: "Final Year (7th Semester)",
    current: true,
  },
];

export default function Education() {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const nodesRef = useRef([]);
  const trackRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const timeline = timelineRef.current;
    const nodes = nodesRef.current.filter(Boolean);

    const updateLineHeight = () => {
      const lastNode = nodes[nodes.length - 1];
      if (!timeline || !lastNode) return;
      const timelineRect = timeline.getBoundingClientRect();
      const lastNodeRect = lastNode.getBoundingClientRect();
      // Stop the line exactly at the center of the last node's icon (top-0, w-10 h-10)
      const iconCenter = lastNodeRect.top - timelineRect.top + 20;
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
      gsap.set(nodes, { opacity: 1, x: 0 });
      gsap.set(lineRef.current, { scaleY: 1 });
      return () => resizeObserver.disconnect();
    }

    const nodeTween = gsap.fromTo(
      nodes,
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
      nodeTween.scrollTrigger?.kill();
      lineTween.scrollTrigger?.kill();
      iconTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div
      id="education"
      ref={containerRef}
      className="bg-black text-white w-full scroll-mt-20 px-4 sm:px-6 md:px-14 py-12 sm:py-16 overflow-hidden"
    >
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
          Education
        </h2>
        <p className="text-white text-center pt-2 sm:pt-3 max-w-2xl mx-auto text-xs sm:text-base opacity-90">
          My academic journey, year by year.
        </p>
      </div>

      <div className="max-w-3xl mx-auto relative" ref={timelineRef}>
        <div
          ref={trackRef}
          className="absolute left-[15px] sm:left-6 top-2 w-[2px] bg-white/10"
        ></div>
        <div
          ref={lineRef}
          className="absolute left-[15px] sm:left-6 top-2 w-[2px] bg-gradient-to-b from-orange-500 to-red-600"
        ></div>

        <div className="space-y-6 sm:space-y-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              ref={(el) => (nodesRef.current[idx] = el)}
              className="relative pl-11 sm:pl-16"
            >
              <div
                className={`timeline-node-icon absolute left-0 top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black border-2 flex items-center justify-center ${
                  edu.current
                    ? "border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                    : "border-white/20"
                }`}
              >
                <i
                  className={`fa-solid fa-graduation-cap text-xs sm:text-sm ${
                    edu.current ? "text-orange-500" : "text-gray-400"
                  }`}
                ></i>
              </div>

              <div
                className={`bg-white/5 backdrop-blur-md border rounded-2xl p-4 sm:p-6 transition-all duration-300 hover:bg-white/10 ${
                  edu.current
                    ? "border-orange-500/30 hover:border-orange-500/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)]"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
                  <h3 className="text-base sm:text-xl font-bold text-orange-400">{edu.degree}</h3>
                  {edu.current && (
                    <span className="flex items-center gap-2 text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full whitespace-nowrap w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                      Ongoing
                    </span>
                  )}
                </div>
                {edu.institution && (
                  <p className="text-gray-300 font-medium text-sm sm:text-base">{edu.institution}</p>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2">
                  <p className="text-gray-500 text-xs sm:text-sm tracking-wide">{edu.duration}</p>
                  {edu.score && (
                    <span className="text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2.5 py-0.5 rounded-full">
                      {edu.score}
                    </span>
                  )}
                </div>
                {edu.note && (
                  <p className="text-gray-400 text-xs sm:text-sm mt-2 italic">{edu.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
