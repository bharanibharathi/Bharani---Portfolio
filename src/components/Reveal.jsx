import { useEffect, useRef, useState } from "react";

// Returns [ref, inView]. Flips to true once, the first time the element
// scrolls into view (so animations play once, not every time).
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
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
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const FROM = {
  up: "perspective(900px) translateY(36px) rotateX(18deg)",
  down: "perspective(900px) translateY(-36px) rotateX(-18deg)",
  left: "perspective(900px) translateX(-48px) rotateY(16deg)",
  right: "perspective(900px) translateX(48px) rotateY(-16deg)",
  zoom: "perspective(900px) scale(0.9) translateZ(-60px) rotateX(10deg)",
};

// Fades/slides its content in when scrolled into view.
// <Reveal from="left" delay={120} className="card ...">...</Reveal>
export default function Reveal({
  as: Tag = "div",
  from = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "in" : ""} ${className}`}
      style={{ "--from": FROM[from] || FROM.up, "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
