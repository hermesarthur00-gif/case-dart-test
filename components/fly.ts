"use client";
import { gsap, reduced } from "@/lib/gsap";
import { useIsland } from "@/lib/store";

function visibleTarget(id: string) {
  const els = Array.from(document.querySelectorAll<HTMLElement>(`[data-fly-target="${id}"]`));
  return els.find((e) => e.offsetParent !== null && e.getBoundingClientRect().width > 0) ?? null;
}

/** Fait voler une miniature de l'œuvre jusqu'à l'icône de la Dynamic Island, puis déclenche la réaction. */
export function flyTo(kind: "bag" | "fav", src: string | null, from: DOMRect | null) {
  const island = useIsland.getState();
  const done = () => (kind === "bag" ? island.doBump() : island.doFavBump());
  const target = visibleTarget(kind);
  if (!src || !from || !target || reduced()) {
    done();
    return;
  }
  const to = target.getBoundingClientRect();
  const size = Math.min(from.width, from.height, 140);
  const startX = from.left + from.width / 2 - size / 2;
  const startY = from.top + from.height / 2 - size / 2;
  const endX = to.left + to.width / 2 - 14;
  const endY = to.top + to.height / 2 - 14;
  const el = document.createElement("img");
  el.src = src;
  el.alt = "";
  Object.assign(el.style, {
    position: "fixed",
    left: "0px",
    top: "0px",
    width: size + "px",
    height: size + "px",
    objectFit: "cover",
    borderRadius: "22px",
    zIndex: "9999",
    pointerEvents: "none",
    boxShadow: "0 20px 50px rgba(14,14,14,.35)",
    willChange: "transform",
  } as CSSStyleDeclaration);
  document.body.appendChild(el);
  const tl = gsap.timeline({ onComplete: () => { el.remove(); done(); } });
  gsap.set(el, { x: startX, y: startY, scale: 0.6, opacity: 0 });
  tl.to(el, { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out" })
    .to(el, { x: endX, duration: 0.85, ease: "power1.inOut" }, 0.15)
    .to(el, { keyframes: [{ y: Math.min(startY, endY) - 90, ease: "power2.out", duration: 0.38 }, { y: endY, ease: "power2.in", duration: 0.47 }] }, 0.15)
    .to(el, { width: 28, height: 28, borderRadius: 14, rotate: kind === "fav" ? -12 : 10, duration: 0.85, ease: "power2.in" }, 0.15)
    .to(el, { opacity: 0, duration: 0.12 }, 0.9);
}
