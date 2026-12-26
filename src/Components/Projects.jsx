import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import lotuscakesin from "../assets/projectImg/Lotus Cakes.png";
import ecommerce from "../assets/projectImg/E-Commerce.png";
import collegeos from "../assets/projectImg/collegeos.png";
import devreview from "../assets/projectImg/devreview.png";

const projectsData = [
  {
    img: devreview,
    featured: true,
    title: "DevReview",
    desc: "Full-stack developer community platform where users showcase projects, explore and review community work, like, follow developers, and manage profiles. Implements JWT, Google OAuth, Email OTP verification, and RBAC with complete project CRUD and social features — deployed on Vercel and Render with MongoDB Atlas.",
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT & OAuth", "Resend"],
    liveLink: "https://dev-re-view.vercel.app",
    codeLink: "https://github.com/Hamidrza0008/DevReview",
  },
  {
    img: lotuscakesin,
    title: "Lotus Cakes",
    desc: "Lotus Cakes is a full-stack e-commerce web application developed for online cake ordering and management. The platform allows users to browse products, add items to the cart, place orders, and manage their accounts securely through authentication. An admin dashboard is provided for managing products, orders, and users. The project is built using Next.js, React.js, JavaScript, Tailwind CSS, MySQL, and JWT Authentication. The application is deployed on Vercel, while the MySQL database is hosted on Railway, ensuring reliable performance and scalability.",
    tags: ["Next.js", "React.js", "Tailwind CSS", "MySQL", "JWT"],
    liveLink: "https://lotuscakesin.vercel.app/",
    codeLink: "https://github.com/Hamidrza0008/Lotus-Cakes",
  },
  {
    img: collegeos,
    title: "College OS",
    desc: "AI-powered digital campus platform centralizing academic and campus workflows for students and faculty using Next.js, React.js, Node.js, Express.js, and MongoDB. Features role-based dashboards with timetable, attendance, marks, notices, assignments, events, student profiles, Lost & Found, and AI-powered campus assistance.",
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Campus AI"],
    liveLink: "https://collage-os-nu.vercel.app",
    codeLink: "https://github.com/Hamidrza0008/Collage-OS",
  },
  {
    img: ecommerce,
    title: "E-Commerce",
    desc: "Elite E-commerce platform built with React, Tailwind CSS, and Redux Toolkit. Features include secure Authentication (Login/Logout), Protected Routes, and dynamic State Management for Cart and Wishlist. Integrated with React Router for seamless navigation across multiple premium-designed pages for a high-performance experience.",
    tags: ["React", "Redux Toolkit", "Tailwind CSS", "React Router"],
    liveLink: "https://hamidrza0008.github.io/E-Commerce/",
    codeLink: "https://github.com/Hamidrza0008/E-Commerce",
  },
];

export default function Projects() {
  const cardsRef = useRef([]);
  const dialogRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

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
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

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
      className="w-full bg-black text-white scroll-mt-20 py-16 overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14">
        <div className="text-center mb-12">
          <h2 className="heading-shine text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
            Projects
          </h2>
          <p className="text-white text-center pt-3 max-w-2xl mx-auto text-sm sm:text-base opacity-90">
            Explore my portfolio of responsive and interactive web applications that
            showcase my skills in Next.js, React, Node.js, and modern full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full py-6">
          {projectsData.map((proj, index) => (
            <article
              key={proj.title}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`group flex flex-col bg-white/5 backdrop-blur-lg border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40 hover:shadow-[0_0_28px_rgba(249,115,22,0.22)] ${
                proj.featured
                  ? "border-orange-500/40 shadow-[0_0_25px_rgba(249,115,22,0.12)]"
                  : "border-white/10"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(proj)}
                aria-label={`View full details for ${proj.title}`}
                className="relative overflow-hidden aspect-video w-full border-b border-white/10 cursor-pointer text-left"
              >
                {proj.featured && (
                  <span className="absolute top-3 left-3 z-10 flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white px-3 py-1 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                    <i className="fa-solid fa-star text-[10px]"></i>
                    Featured Project
                  </span>
                )}
                <img
                  src={proj.img}
                  alt={proj.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
              </button>

              <div className="p-6 flex-grow flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-3 leading-relaxed line-clamp-3">
                    {proj.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="mt-2 text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    Read more
                    <i className="fa-solid fa-arrow-right text-[10px]"></i>
                  </button>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full border border-orange-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex-1 text-center text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-transform before:duration-1000 hover:before:translate-x-full"
                    >
                      Live Demo
                    </a>
                    <a
                      href={proj.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-sm font-semibold bg-white/5 hover:bg-white/10 text-white py-3 px-4 rounded-xl border border-white/10 transition-colors duration-300"
                    >
                      Source Code
                    </a>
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
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full h-full object-cover object-top"
              />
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