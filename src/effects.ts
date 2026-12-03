import React from "react";

/**
 * Pointer-driven card effects — original code. Behaviours after MIT-licensed
 * 21st.dev components (Glare Card, Glowing Effect, Tilt Card), re-implemented
 * from their described behaviour only: a warm gold glare that follows the
 * pointer across a card, a soft gold glow blooming near the cursor, and a
 * very small tilt on product cards. This hook only writes CSS variables;
 * every visual lives in index.css.
 *
 * Deliberately safe around the template's GSAP: GSAP animates .mat-product
 * and .mat-plate themselves (inline transforms), so this hook never touches
 * their transforms — glare and tilt live on the inner .mat-arch, and the
 * border glow is a ::after overlay.
 */
const GLOW_SEL = ".mat-plate, .mat-tile, .mat-hl, .mat-designs, .mh-card";

export function useCardFx() {
  React.useEffect(() => {
    const setVars = (el: HTMLElement, x: number, y: number) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((x - r.left) / r.width) * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (((y - r.top) / r.height) * 100).toFixed(1) + "%");
    };
    let lastArch: HTMLElement | null = null;
    const resetArch = (arch: HTMLElement | null) => {
      if (!arch) return;
      arch.style.setProperty("--rx", "0deg");
      arch.style.setProperty("--ry", "0deg");
    };
    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const glow = target?.closest?.(GLOW_SEL) as HTMLElement | null;
      if (glow) setVars(glow, e.clientX, e.clientY);
      const product = target?.closest?.(".mat-product") as HTMLElement | null;
      const arch = product?.querySelector<HTMLElement>(".mat-arch") ?? null;
      if (arch !== lastArch) {
        resetArch(lastArch);
        lastArch = arch;
      }
      if (arch) {
        setVars(arch, e.clientX, e.clientY);
        const r = arch.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        arch.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
        arch.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      }
    };
    const onLeave = () => {
      resetArch(lastArch);
      lastArch = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
