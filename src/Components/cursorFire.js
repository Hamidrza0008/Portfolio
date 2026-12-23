import { useEffect } from "react";

const THROTTLE_MS = 45;
const LIFETIME_MS = 550;

export default function CursorFire() {
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    let lastSpawn = 0;
    const timers = new Set();
    const nodes = new Set();

    const handleMouseMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < THROTTLE_MS) return;
      lastSpawn = now;

      const fire = document.createElement("div");
      fire.className = "fire";
      fire.style.left = `${e.clientX}px`;
      fire.style.top = `${e.clientY}px`;
      document.body.appendChild(fire);
      nodes.add(fire);

      const timer = setTimeout(() => {
        fire.remove();
        nodes.delete(fire);
        timers.delete(timer);
      }, LIFETIME_MS);
      timers.add(timer);
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      timers.forEach((t) => clearTimeout(t));
      nodes.forEach((n) => n.remove());
    };
  }, []);

  return null;
}
