import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Contact() {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [copied, setCopied] = useState(null);
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied((prev) => (prev === label ? null : prev)), 2000);
    } catch {
      // Fallback ignored if clipboard API is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Hamid,\n\n${form.message.trim()}\n\nBest,\n${form.name.trim() || "Visitor"}`
    );
    window.location.href = `mailto:hamidrza0008@gmail.com?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set([leftRef.current, rightRef.current], { opacity: 1, y: 0 });
      return;
    }

    const leftAnim = gsap.fromTo(
      leftRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", paused: true, clearProps: "transform" }
    );
    const rightAnim = gsap.fromTo(
      rightRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", paused: true, delay: 0.12, clearProps: "transform" }
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          leftAnim.play();
          rightAnim.play();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      leftAnim.kill();
      rightAnim.kill();
    };
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="bg-black text-white w-full scroll-mt-20 py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-14">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="heading-shine text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold inline-block pb-2">
            Get In Touch
          </h2>
          <p className="text-white text-center pt-2 sm:pt-3 max-w-2xl mx-auto text-xs sm:text-base opacity-90">
            Have a project in mind or an opportunity to discuss? I'd love to hear from you.
          </p>
        </div>

        <div className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-4 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-start">
          {/* Left Column — Direct Contact & Socials */}
          <div ref={leftRef} className="space-y-5 sm:space-y-6 text-center lg:text-left min-w-0">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-[11px] sm:text-sm font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3.5 sm:px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-500 motion-safe:animate-pulse shrink-0"></span>
                Open to internship &amp; full-time opportunities
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white">
                Let's build something great, together.
              </h3>
              <p className="text-gray-400 text-xs sm:text-base max-w-md mx-auto lg:mx-0">
                Reach out directly via email or phone, or send a quick message using the form.
              </p>
            </div>

            <div className="space-y-3 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-2 min-w-0">
                <a
                  href="mailto:hamidrza0008@gmail.com"
                  className="flex-1 min-w-0 flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 h-11 sm:h-12 font-semibold bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 transition-colors duration-300 text-xs sm:text-base px-3.5 sm:px-4"
                >
                  <i className="fa-solid fa-envelope text-orange-400 shrink-0" aria-hidden="true"></i>
                  <span className="truncate">hamidrza0008@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("hamidrza0008@gmail.com", "email")}
                  aria-label="Copy email address"
                  title={copied === "email" ? "Copied!" : "Copy email"}
                  className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-orange-400 transition cursor-pointer"
                >
                  <i className={`fa-solid transition-transform duration-200 ${copied === "email" ? "fa-check text-green-400 scale-110" : "fa-copy"}`}></i>
                </button>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <a
                  href="tel:+919599424493"
                  className="flex-1 min-w-0 flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 h-11 sm:h-12 font-semibold bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 transition-colors duration-300 text-xs sm:text-base px-3.5 sm:px-4"
                >
                  <i className="fa-solid fa-phone text-orange-400 shrink-0" aria-hidden="true"></i>
                  +91 9599424493
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("+919599424493", "phone")}
                  aria-label="Copy phone number"
                  title={copied === "phone" ? "Copied!" : "Copy phone number"}
                  className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-orange-400 transition cursor-pointer"
                >
                  <i className={`fa-solid transition-transform duration-200 ${copied === "phone" ? "fa-check text-green-400 scale-110" : "fa-copy"}`}></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-5 pt-1">
              <a href="https://github.com/Hamidrza0008" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-neutral-400 text-xl hover:text-white transition-all duration-300 hover:scale-110">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/hamid-rza-76303b2a7/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-neutral-400 text-xl hover:text-blue-500 transition-all duration-300 hover:scale-110">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="https://www.instagram.com/hamid___0008" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-neutral-400 text-xl hover:text-pink-500 transition-all duration-300 hover:scale-110">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Right Column — Quick Message Form */}
          <form
            ref={rightRef}
            onSubmit={handleSubmit}
            className="w-full space-y-4 bg-black/40 border border-white/10 rounded-2xl p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="John Doe"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none transition"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Project / Role"
                  className="w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-300 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about your project or opportunity..."
                className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 inline-flex items-center justify-center gap-2 font-semibold bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:opacity-95 cursor-pointer text-sm sm:text-base"
            >
              <i className="fa-solid fa-paper-plane text-xs" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
