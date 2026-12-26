import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import tailwind from "../assets/img/tailwind.svg";
import gsapLogo from "../assets/img/gsap.png";

const techStack = [
  {
    category: "Frontend Development",
    items: [
      { label: "HTML5", icon: "fa-html5" },
      { label: "CSS3", icon: "fa-css3-alt" },
      { label: "JavaScript (ES6+)", icon: "fa-js" },
      { label: "React.js", icon: "fa-react" },
      { label: "Next.js", icon: "fa-globe", solid: true },
      { label: "Tailwind CSS", img: tailwind },
      { label: "Framer Motion", icon: "fa-wand-magic-sparkles", solid: true },
      { label: "GSAP", img: gsapLogo },
      { label: "Redux Toolkit", icon: "fa-gear", solid: true },
      { label: "Context API", icon: "fa-share-nodes", solid: true },
      { label: "Responsive Web Design", icon: "fa-mobile-screen-button", solid: true },
      { label: "Modern UI/UX Design", icon: "fa-palette", solid: true },
      { label: "Dashboard Development", icon: "fa-table-columns", solid: true },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { label: "Node.js", icon: "fa-node-js" },
      { label: "Express.js", icon: "fa-server", solid: true },
      { label: "REST APIs", icon: "fa-plug", solid: true },
      { label: "CRUD Operations", icon: "fa-arrows-rotate", solid: true },
      { label: "API Integration", icon: "fa-link", solid: true },
      { label: "Middleware Development", icon: "fa-layer-group", solid: true },
      { label: "File Upload APIs", icon: "fa-cloud-arrow-up", solid: true },
      { label: "Pagination", icon: "fa-ellipsis", solid: true },
      { label: "Search & Filtering", icon: "fa-magnifying-glass", solid: true },
      { label: "Data Validation", icon: "fa-circle-check", solid: true },
      { label: "Error Handling", icon: "fa-triangle-exclamation", solid: true },
      { label: "Project Architecture", icon: "fa-sitemap", solid: true },
    ],
  },
  {
    category: "Authentication & Security",
    items: [
      { label: "JWT Authentication", icon: "fa-shield-halved", solid: true },
      { label: "Google OAuth 2.0", icon: "fa-google" },
      { label: "OTP Authentication", icon: "fa-key", solid: true },
      { label: "HTTP-only Cookies", icon: "fa-cookie", solid: true },
      { label: "Password Reset", icon: "fa-unlock-keyhole", solid: true },
      { label: "Protected Routes", icon: "fa-route", solid: true },
      { label: "RBAC", icon: "fa-user-shield", solid: true },
    ],
  },
  {
    category: "Database",
    items: [
      { label: "MongoDB", icon: "fa-leaf", solid: true },
      { label: "Mongoose", icon: "fa-diagram-project", solid: true },
      { label: "MySQL", icon: "fa-database", solid: true },
      { label: "MongoDB Atlas", icon: "fa-earth-americas", solid: true },
      { label: "Database Design", icon: "fa-table", solid: true },
    ],
  },
  {
    category: "Cloud, Deployment & DevOps",
    items: [
      { label: "Vercel", icon: "fa-bolt", solid: true },
      { label: "Render", icon: "fa-cloud", solid: true },
      { label: "Railway", icon: "fa-train", solid: true },
      { label: "Production Deployment", icon: "fa-rocket", solid: true },
      { label: "Custom Domain & DNS", icon: "fa-globe", solid: true },
      { label: "SSL/HTTPS Config", icon: "fa-lock", solid: true },
      { label: "Environment Variables", icon: "fa-sliders", solid: true },
      { label: "CORS Configuration", icon: "fa-right-left", solid: true },
      { label: "Build Optimization", icon: "fa-gauge-high", solid: true },
    ],
  },
  {
    category: "SEO & Web Services",
    items: [
      { label: "Google Search Console", icon: "fa-google" },
      { label: "Website Indexing", icon: "fa-book", solid: true },
      { label: "Sitemap.xml", icon: "fa-map", solid: true },
      { label: "Robots.txt", icon: "fa-robot", solid: true },
      { label: "Technical SEO", icon: "fa-magnifying-glass-chart", solid: true },
    ],
  },
  {
    category: "Tools & Best Practices",
    items: [
      { label: "Git & GitHub", icon: "fa-github" },
      { label: "Git Workflow", icon: "fa-git-alt" },
      { label: "Postman", icon: "fa-paper-plane", solid: true },
      { label: "Figma", icon: "fa-figma" },
      { label: "Cloudinary", icon: "fa-cloud", solid: true },
      { label: "Nodemailer", icon: "fa-envelope", solid: true },
      { label: "Resend", icon: "fa-paper-plane", solid: true },
      { label: "Session & Cookie Mgmt", icon: "fa-user-lock", solid: true },
      { label: "Media Optimization", icon: "fa-image", solid: true },
      { label: "Performance Optimization", icon: "fa-gauge-high", solid: true },
      { label: "Debugging & Troubleshooting", icon: "fa-bug", solid: true },
      { label: "Clean Code Practices", icon: "fa-code", solid: true },
      { label: "AI Tools", icon: "fa-brain", solid: true },
    ],
  },
];

export default function Skills() {
  const containerRef = useRef(null);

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
        duration: 0.5,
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
  }, []);

  return (
    <div
      id="skills"
      ref={containerRef}
      className="bg-black w-full scroll-mt-20 py-16 overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14">
      <div className="text-center mb-10">
        <h2 className="heading-shine text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
          Skills & Tech Stack
        </h2>
        <p className="text-white text-center pt-3 max-w-2xl mx-auto text-sm sm:text-base opacity-90">
          I have acquired essential skills that empower me to create and build
          professional, functional, and visually appealing web applications.
        </p>
      </div>

      <div className="w-full space-y-7">
        {techStack.map((group, gIdx) => (
          <div key={gIdx} className="space-y-3">
            <h2 className="text-sm md:text-base font-semibold text-gray-300 border-l-4 border-orange-500 pl-3 tracking-wide uppercase">
              {group.category}
            </h2>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="skill-card group flex items-center gap-2 px-3.5 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 transition-all duration-300 hover:scale-105 hover:border-orange-500/50 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                >
                  {skill.img ? (
                    <img
                      src={skill.img}
                      alt={skill.label}
                      className="h-4 w-4 object-contain opacity-80 group-hover:opacity-100 transition-all duration-300 invert"
                    />
                  ) : (
                    <i
                      className={`fa-${skill.solid ? "solid" : "brands"} ${skill.icon} text-sm text-orange-500/80 group-hover:text-orange-500 transition-all duration-300`}
                    ></i>
                  )}
                  <span className="text-xs sm:text-sm font-medium text-gray-400 group-hover:text-orange-400 transition-colors duration-300 whitespace-nowrap">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
