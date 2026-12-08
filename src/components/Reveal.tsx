"use client";

import { useEffect, useRef, type ReactNode } from "react";

let observer: IntersectionObserver | undefined;
const callbacks = new WeakMap<Element, () => void>();

export function Reveal({
  children,
  delay = 0,
  immediateDelay,
  className = "",
  group = false,
}: {
  children: ReactNode;
  delay?: number;
  immediateDelay?: number;
  className?: string;
  group?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mountedAt = performance.now();

    observer ??= new IntersectionObserver((entries, instance) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.();
          callbacks.delete(entry.target);
          entry.target.setAttribute("data-reveal", "visible");
          instance.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -32px 0px" });

    if (immediateDelay !== undefined) {
      callbacks.set(element, () => {
        const appliedDelay = performance.now() - mountedAt < 180 && window.scrollY < 40 ? immediateDelay : delay;
        if (appliedDelay) element.style.setProperty("--reveal-delay", `${appliedDelay}s`);
      });
    } else if (delay) {
      element.style.setProperty("--reveal-delay", `${delay}s`);
    }

    element.dataset.reveal = "pending";
    observer.observe(element);
    return () => {
      callbacks.delete(element);
      observer?.unobserve(element);
    };
  }, [delay, immediateDelay]);

  return <div ref={ref} className={className} data-reveal-group={group ? "" : undefined}>{children}</div>;
}
