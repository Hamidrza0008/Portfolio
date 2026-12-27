import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import lotuscakesin from "../assets/projectImg/Lotus Cakes.webp";
import ecommerce from "../assets/projectImg/E-Commerce.webp";
import collegeos from "../assets/projectImg/collegeos.webp";
import devreview from "../assets/projectImg/devreview.webp";

const projectsData = [
  {
    img: devreview,
    featured: true,
    category: "Full-Stack",
    title: "DevReview",
    desc: "Full-stack developer community platform where users showcase projects, explore and review community work, like, follow developers, and manage profiles. Implements JWT, Google OAuth, Email OTP verification, and RBAC with complete project CRUD and social features — deployed on Vercel and Render with MongoDB Atlas.",
    highlights: [
      "JWT, Google OAuth 2.0, Email OTP verification, and Role-Based Access Control (RBAC)",
      "Full project CRUD, developer follow/like interactions, and community reviews",
      "Deployed across Vercel (frontend), Render (API), and MongoDB Atlas",
    ],
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT & OAuth", "Resend"],
    liveLink: "https://dev-re-view.vercel.app",
    codeLink: "https://github.com/Hamidrza0008/DevReview",
  },
  {
    img: lotuscakesin,
    category: "Full-Stack",
    title: "Lotus Cakes",
    desc: "Lotus Cakes is a full-stack e-commerce web application developed for online cake ordering and management. The platform allows users to browse products, add items to the cart, place orders, and manage their accounts securely through authentication. An admin dashboard is provided for managing products, orders, and users. The project is built using Next.js, React.js, JavaScript, Tailwind CSS, MySQL, and JWT Authentication. The application is deployed on Vercel, while the MySQL database is hosted on Railway, ensuring reliable performance and scalability.",
    highlights: [
      "Customer ordering flow with cart, checkout, and JWT-secured user accounts",
      "Admin dashboard for managing products, orders, and users",
      "Next.js + Tailwind CSS deployed on Vercel with MySQL hosted on Railway",
    ],
    tags: ["Next.js", "React.js", "Tailwind CSS", "MySQL", "JWT"],
    liveLink: "https://lotuscakesin.vercel.app/",
    codeLink: "https://github.com/Hamidrza0008/Lotus-Cakes",
  },
  {
    img: collegeos,
    category: "Full-Stack",
    title: "College OS",
    desc: "AI-powered digital campus platform centralizing academic and campus workflows for students and faculty using Next.js, React.js, Node.js, Express.js, and MongoDB. Features role-based dashboards with timetable, attendance, marks, notices, assignments, events, student profiles, Lost & Found, and AI-powered campus assistance.",
    highlights: [
      "Role-based student and faculty dashboards for timetable, attendance, and marks",
      "Centralized notices, assignments, events, and Lost & Found workflows",
      "Integrated Campus AI assistance backed by Node.js, Express.js, and MongoDB Atlas",
    ],
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Campus AI"],
    liveLink: "https://collage-os-nu.vercel.app",
    codeLink: "https://github.com/Hamidrza0008/Collage-OS",
  },
  {
    category: "Full-Stack",
    title: "Taskify",
    desc: "Full-stack task management web app built with Next.js, Tailwind CSS, and MySQL. Features secure JWT authentication, user-specific task handling, date-wise task management, status filters (all, done, undone), and daily productivity score tracking.",
    highlights: [
      "JWT-authenticated user-specific task CRUD and date-wise organization",
      "Status filtering (All, Done, Undone) with daily productivity score tracking",
      "Built with Next.js, Tailwind CSS, and MySQL REST APIs",
    ],
    tags: ["Next.js", "MySQL", "JWT", "Tailwind CSS"],
    liveLink: "https://taskro.vercel.app/",
    codeLink: "https://github.com/Hamidrza0008/Taskify",
  },
  {
    category: "Frontend",
    title: "Undiscovered Studio",
    desc: "Modern web design and development agency website built with Next.js, React, Tailwind CSS, and Framer Motion — crafted for fast performance, responsive layouts, and SEO-friendly digital experiences on a custom domain.",
    highlights: [
      "Production agency site live on custom domain (undiscoveredstudio.in)",
      "Smooth interactive sections powered by Next.js, Tailwind CSS, and Framer Motion",
      "SEO-optimized architecture and responsive multi-device layouts",
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://www.undiscoveredstudio.in/",
    codeLink: "https://github.com/Hamidrza0008/Undiscovered-Studio",
  },
  {
    img: ecommerce,
    category: "Frontend",
    title: "E-Commerce",
    desc: "Elite E-commerce platform built with React, Tailwind CSS, and Redux Toolkit. Features include secure Authentication (Login/Logout), Protected Routes, and dynamic State Management for Cart and Wishlist. Integrated with React Router for seamless navigation across multiple premium-designed pages for a high-performance experience.",
    highlights: [
      "Redux Toolkit state management for Cart, Wishlist, and Auth flows",
      "Protected Routes and multi-page navigation via React Router",
      "Responsive UI built with React and Tailwind CSS",
    ],
    tags: ["React", "Redux Toolkit", "Tailwind CSS", "React Router"],
    liveLink: "https://hamidrza0008.github.io/E-Commerce/",
    codeLink: "https://github.com/Hamidrza0008/E-Commerce",
  },
];

const PROJECT_FILTERS = ["All", "Full-Stack", "Frontend"];

export default function Projects() {
  const cardsRef = useRef([]);
  const dialogRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((proj) => proj.category === activeFilter);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(cards, { opacity: 0, y: 36 });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target);
        if (visible.length === 0) return;

        gsap.to(visible, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
        visible.forEach((el) => observer.unobserve(el));
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="w-full bg-black text-white scroll-mt-20 py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-6">
          <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
            Projects
          </h2>
          <p className="text-neutral-300 text-center pt-2 max-w-xl mx-auto text-xs sm:text-sm opacity-90">
            Selected full-stack and frontend builds. Click any card for architecture details.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="flex flex-wrap items-center justify-center gap-2 mb-7"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white border-transparent shadow-[0_0_14px_rgba(249,115,22,0.35)]"
                    : "bg-white/5 text-neutral-300 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
          {filteredProjects.map((proj, index) => (
            <article
              key={proj.title}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`group flex flex-col bg-white/[0.04] backdrop-blur-lg border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_0_22px_rgba(249,115,22,0.18)] ${
                proj.featured
                  ? "border-orange-500/35 shadow-[0_0_20px_rgba(249,115,22,0.10)]"
                  : "border-white/10"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(proj)}
                aria-label={`View full details for ${proj.title}`}
                className="relative overflow-hidden h-44 sm:h-48 w-full border-b border-white/10 cursor-pointer text-left"
              >
                {proj.featured && (
                  <span className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 text-[11px] font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white px-2.5 py-0.5 rounded-full shadow">
                    <i className="fa-solid fa-star text-[9px]" aria-hidden="true"></i>
                    Featured
                  </span>
                )}
                {proj.img ? (
                  <img
                    src={proj.img}
                    alt={proj.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex flex-col items-center justify-center p-6 relative">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.45),transparent_55%)]"
                    />
                    <span className="relative text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                      {proj.title}
                    </span>
                    <span className="relative mt-1.5 text-[11px] font-mono text-neutral-400">
                      {proj.liveLink.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>
              </button>

              <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-orange-400 group-hover:text-orange-300 transition-colors duration-200">
                      {proj.title}
                    </h3>
                    <span className="text-[11px] font-medium text-neutral-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-2">
                    {proj.desc}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium bg-orange-500/10 text-orange-300 px-2.5 py-0.5 rounded-full border border-orange-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                    {proj.tags.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="text-[11px] font-medium text-neutral-400 hover:text-orange-400 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 cursor-pointer transition-colors"
                      >
                        +{proj.tags.length - 3} more
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-xs sm:text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 px-3 rounded-lg transition-all duration-200 hover:shadow-[0_0_16px_rgba(249,115,22,0.4)] hover:opacity-95"
                    >
                      Live Demo
                    </a>
                    <a
                      href={proj.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-xs sm:text-sm font-semibold bg-white/5 hover:bg-white/10 text-white py-2 px-3 rounded-lg border border-white/10 transition-colors duration-200"
                    >
                      Code
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      aria-label={`Details for ${proj.title}`}
                      className="px-3 py-2 text-xs sm:text-sm font-medium bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white rounded-lg border border-white/10 transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90vh] overflow-y-auto bg-neutral-950 text-white border border-white/15 rounded-2xl shadow-2xl p-0 backdrop:bg-black/80 backdrop:backdrop-blur-md"
      >
        {selectedProject && (
          <div>
            <div className="relative aspect-video w-full border-b border-white/10 overflow-hidden">
              {selectedProject.img ? (
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex flex-col items-center justify-center p-6">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    {selectedProject.title}
                  </span>
                  <span className="mt-2 text-xs font-mono text-neutral-400">
                    {selectedProject.liveLink.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 flex items-center justify-center cursor-pointer transition"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-orange-400">
                  {selectedProject.title}
                </h3>
                {selectedProject.featured && (
                  <span className="text-xs font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                {selectedProject.desc}
              </p>

              {selectedProject.highlights && (
                <div className="space-y-2 pt-1">
                  <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <i className="fa-solid fa-check text-orange-500 text-xs mt-1.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full border border-orange-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4 rounded-xl hover:opacity-90 transition"
                >
                  Open Live Demo
                </a>
                <a
                  href={selectedProject.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-sm font-semibold bg-white/5 hover:bg-white/10 text-white py-3 px-4 rounded-xl border border-white/10 transition"
                >
                  View Source Code
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
