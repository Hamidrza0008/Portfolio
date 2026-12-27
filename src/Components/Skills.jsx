import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import tailwind from "../assets/img/tailwind.svg";
import gsapLogo from "../assets/img/gsap.png";

const techStack = [
  {
    category: "Frontend",
    items: [
      { label: "Next.js", icon: "fa-globe", solid: true },
      { label: "React.js", icon: "fa-react" },
      { label: "JavaScript (ES6+)", icon: "fa-js" },
      { label: "Tailwind CSS", img: tailwind },
      { label: "HTML5", icon: "fa-html5" },
      { label: "CSS3", icon: "fa-css3-alt" },
      { label: "Redux Toolkit", icon: "fa-gear", solid: true },
      { label: "GSAP", img: gsapLogo },
      { label: "Framer Motion", icon: "fa-wand-magic-sparkles", solid: true },
    ],
  },
  {
    category: "Backend & Auth",
    items: [
      { label: "Node.js", icon: "fa-node-js" },
      { label: "Express.js", icon: "fa-server", solid: true },
      { label: "REST APIs", icon: "fa-plug", solid: true },
      { label: "JWT & Cookies", icon: "fa-shield-halved", solid: true },
      { label: "Google OAuth 2.0", icon: "fa-google" },
      { label: "OTP Auth", icon: "fa-key", solid: true },
      { label: "RBAC", icon: "fa-user-shield", solid: true },
    ],
  },
  {
    category: "Database & Cloud",
    items: [
      { label: "MongoDB", icon: "fa-leaf", solid: true },
      { label: "Mongoose", icon: "fa-diagram-project", solid: true },
      { label: "MySQL", icon: "fa-database", solid: true },
      { label: "MongoDB Atlas", icon: "fa-earth-americas", solid: true },
      { label: "Vercel", icon: "fa-bolt", solid: true },
      { label: "Render", icon: "fa-cloud", solid: true },
      { label: "Railway", icon: "fa-train", solid: true },
    ],
  },
  {
    category: "Tools",
    items: [
      { label: "Git & GitHub", icon: "fa-github" },
      { label: "Postman", icon: "fa-paper-plane", solid: true },
      { label: "Figma", icon: "fa-figma" },
      { label: "Cloudinary", icon: "fa-cloud-arrow-up", solid: true },
      { label: "Nodemailer", icon: "fa-envelope", solid: true },
      { label: "Resend", icon: "fa-paper-plane", solid: true },
      { label: "Technical SEO", icon: "fa-magnifying-glass-chart", solid: true },
    ],
  },
];

const CATEGORIES = ["All", ...techStack.map((group) => group.category)];

export default function Skills() {
  const containerRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleGroups =
    activeCategory === "All"
      ? techStack
      : techStack.filter((group) => group.category === activeCategory);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".skill-card");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    gsap.set(cards, { opacity: 0, scale: 0.9, y: 24 });

    let revealed = false;
    const animateIn = () => {
      if (revealed) return;
      revealed = true;
      gsap.to(cards, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.45,
        ease: "back.out(1.4)",
        stagger: 0.025,
        clearProps: "transform",
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateIn();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="bg-black w-full scroll-mt-20 py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-14">
        <div className="text-center mb-7 sm:mb-8">
          <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
            Skills &amp; Tech Stack
          </h2>
          <p className="text-white text-center pt-2 sm:pt-3 max-w-2xl mx-auto text-xs sm:text-base opacity-90">
            Core technologies I use to build and ship production full-stack applications.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-10"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white border-transparent shadow-[0_0_16px_rgba(249,115,22,0.35)]"
                    : "bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="w-full space-y-7">
          {visibleGroups.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-sm md:text-base font-semibold text-gray-300 border-l-4 border-orange-500 pl-3 tracking-wide uppercase">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <div
                    key={skill.label}
                    className="skill-card group flex items-center gap-2 px-3.5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 transition-all duration-300 hover:scale-105 hover:border-orange-500/50 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                  >
                    {skill.img ? (
                      <img
                        src={skill.img}
                        alt={skill.label}
                        width={16}
                        height={16}
                        className="h-4 w-4 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 invert"
                      />
                    ) : (
                      <i
                        aria-hidden="true"
                        className={`fa-${skill.solid ? "solid" : "brands"} ${skill.icon} text-sm text-orange-500/80 group-hover:text-orange-500 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}
                      ></i>
                    )}
                    <span className="text-xs sm:text-sm font-medium text-gray-300 group-hover:text-orange-400 transition-colors duration-300 whitespace-nowrap">
                      {skill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
