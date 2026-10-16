import { useEffect, useState } from "react";

/**
 * Minimal History-API routing for a two-route app (site + /admin).
 * Path state lives in a module-level store so every usePath() consumer
 * (App and AdminApp) stays in sync.
 */
let currentPath = window.location.pathname;
const listeners = new Set();

function emit() {
  listeners.forEach((listener) => listener(currentPath));
}

window.addEventListener("popstate", () => {
  currentPath = window.location.pathname;
  emit();
});

export function navigate(to) {
  if (to === currentPath) return;
  window.history.pushState(null, "", to);
  currentPath = to;
  emit();
  window.scrollTo(0, 0);
}

export function usePath() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    listeners.add(setPath);
    return () => {
      listeners.delete(setPath);
    };
  }, []);

  return [path, navigate];
}

/** Intercept in-app anchor clicks for paths the SPA handles itself. */
export function interceptLink(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const anchor = e.target.closest("a");
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (href && href.startsWith("/")) {
    e.preventDefault();
    navigate(href);
  }
}
