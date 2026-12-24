const SCROLL_KEYS = new Set([" ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"]);

/**
 * Holds the page at the top without hiding the scrollbar, so nothing shifts on release.
 * Zoom gestures and the `ignore` element keep working. Returns the release function.
 */
export function lockPage({ ignore, onAttempt }: { ignore: Element; onAttempt: () => void }) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const isIgnored = (event: Event) => event.target instanceof Node && ignore.contains(event.target);

  window.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      onAttempt();
    },
    { passive: false, signal },
  );
  window.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length > 1) return;
      if (event.cancelable) event.preventDefault();
      onAttempt();
    },
    { passive: false, signal },
  );
  window.addEventListener(
    "keydown",
    (event) => {
      if (isIgnored(event) || event.ctrlKey || event.metaKey || event.altKey) return;
      if (SCROLL_KEYS.has(event.key)) event.preventDefault();
      if (SCROLL_KEYS.has(event.key) || event.key === "Enter" || event.key === "Escape") onAttempt();
    },
    { signal },
  );
  window.addEventListener("pointerdown", (event) => !isIgnored(event) && onAttempt(), { signal });
  // Dragging the scrollbar is the one route the handlers above cannot stop.
  window.addEventListener("scroll", () => window.scrollY !== 0 && window.scrollTo(0, 0), { signal });

  return () => listeners.abort();
}
