import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and reports when it enters the viewport.
 *
 * @param {object} [options]
 * @param {number} [options.threshold=0.18] — fraction of the element that must be visible
 * @param {boolean} [options.once=true] — stop observing after first intersection
 * @param {string}  [options.rootMargin="0px 0px -8% 0px"]
 * @returns {{ ref: React.RefObject, inView: boolean }}
 */
export function useInView({ threshold = 0.18, once = true, rootMargin = "0px 0px -8% 0px" } = {}) {
  const ref = useRef(null);
  const supported = typeof IntersectionObserver !== "undefined";
  const [inView, setInView] = useState(!supported);

  useEffect(() => {
    const node = ref.current;
    if (!node || !supported) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin, supported]);

  return { ref, inView };
}
