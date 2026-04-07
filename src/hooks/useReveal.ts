import { useEffect, useRef } from "react";

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Observe individual reveal elements
    const targets = el.querySelectorAll(".reveal, .reveal-clip, .reveal-scale");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    // Observe stagger containers — when container enters view, activate all children
    const staggerContainers = el.querySelectorAll(".reveal-stagger");
    const staggerObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const children = e.target.querySelectorAll(".reveal-child");
            children.forEach((child) => child.classList.add("visible"));
            staggerObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((t) => obs.observe(t));
    staggerContainers.forEach((c) => staggerObs.observe(c));

    return () => {
      obs.disconnect();
      staggerObs.disconnect();
    };
  }, []);

  return ref;
}
