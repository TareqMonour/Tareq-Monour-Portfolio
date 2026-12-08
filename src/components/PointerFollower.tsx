"use client";

import { useEffect, useRef } from "react";

const interactiveTarget = "a[href], button, .project-card, .research-card, .research-node, .role-card, [role='button']";

export function PointerFollower() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ring.current;
    if (!element) return;

    const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previousTime = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let hovered: EventTarget | null = null;

    function paint(time: number) {
      if (!element) return;
      const step = 1 - Math.exp(-Math.min(time - previousTime, 34) / 30);
      previousTime = time;
      const arrived = Math.hypot(targetX - x, targetY - y) < 0.35;
      x = arrived ? targetX : x + (targetX - x) * step;
      y = arrived ? targetY : y + (targetY - y) * step;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = arrived ? 0 : window.requestAnimationFrame(paint);
    }

    function hide() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      hovered = null;
      element?.removeAttribute("data-visible");
      element?.removeAttribute("data-interactive");
    }

    function move(event: PointerEvent) {
      if (!element) return;
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;

      if (event.target !== hovered) {
        hovered = event.target;
        element.toggleAttribute("data-interactive", hovered instanceof Element && !!hovered.closest(interactiveTarget));
      }
      if (!element.hasAttribute("data-visible")) {
        x = targetX;
        y = targetY;
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        element.setAttribute("data-visible", "");
      }
      if (!frame && (x !== targetX || y !== targetY)) {
        previousTime = performance.now();
        frame = window.requestAnimationFrame(paint);
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse") hide();
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide();
    }

    function stop() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      hide();
    }

    function update() {
      stop();
      if (!desktopPointer.matches) return;
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerout", leave, { passive: true });
      window.addEventListener("blur", hide);
      window.addEventListener("keydown", hide);
    }

    update();
    desktopPointer.addEventListener("change", update);
    return () => {
      desktopPointer.removeEventListener("change", update);
      stop();
    };
  }, []);

  return <div className="pointer-follower" ref={ring} aria-hidden="true" />;
}
