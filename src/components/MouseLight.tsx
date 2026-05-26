import { useEffect } from "react";

/**
 * A soft cyan spotlight that follows the cursor. Writes --mx/--my
 * percent values to a fixed ".cursor-light" div on every frame.
 * Lightweight: one rAF write per pointermove event.
 */
export default function MouseLight() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch

    const el = document.createElement("div");
    el.className = "cursor-light";
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);

    let pending = false;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;

    const update = () => {
      pending = false;
      el.style.setProperty("--mx", `${mx}px`);
      el.style.setProperty("--my", `${my}px`);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.remove();
    };
  }, []);

  return null;
}
