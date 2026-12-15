"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

export function useInView<T extends Element>(opts: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const { once = true, rootMargin = "0px 0px -12% 0px", threshold = 0 } = opts;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return [ref, inView] as const;
}

/**
 * Agrega la clase `is-in` al entrar en pantalla. Los hijos con `.reveal`,
 * `.line-mask` o `.marker` animan solos (ver globals.css).
 */
export function Reveal({
  as: Tag = "div",
  className = "",
  delay,
  children,
  style,
  self = false,
  id,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children?: ReactNode;
  style?: CSSProperties;
  /** Si es true, el propio elemento lleva `.reveal` (fade + subida). */
  self?: boolean;
  id?: string;
  "aria-hidden"?: boolean | "true" | "false";
  "aria-labelledby"?: string;
  role?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      id={id}
      {...rest}
      className={`${self ? "reveal " : ""}${inView ? "is-in " : ""}${className}`}
      style={{ ...(delay ? ({ "--d": `${delay}ms` } as CSSProperties) : {}), ...style }}
    >
      {children}
    </Tag>
  );
}
