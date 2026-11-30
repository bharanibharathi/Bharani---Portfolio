import { useEffect, useRef } from "react";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

/* ─────────────────────────────────────────────────────────────
   1) 3D mouse tilt for the profile image
   The stage rotates left/right/up/down toward the cursor; its
   children are pushed forward/back in Z (translateZ) so the layers
   separate like real depth. Also drives a moving glare (--gx/--gy).
   ───────────────────────────────────────────────────────────── */
export function useMouseTilt(stageRef, { maxX = 14, maxY = 20 } = {}) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduceMotion() || isTouch()) return;

    const cur = { x: 0, y: 0 };
    const tgt = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      cur.x += (tgt.x - cur.x) * 0.09;
      cur.y += (tgt.y - cur.y) * 0.09;
      stage.style.transform = `rotateX(${(-cur.y * maxX).toFixed(2)}deg) rotateY(${(cur.x * maxY).toFixed(2)}deg)`;
      stage.style.setProperty("--gx", `${50 + cur.x * 45}%`);
      stage.style.setProperty("--gy", `${30 + cur.y * 45}%`);
      const moving = Math.abs(tgt.x - cur.x) > 0.001 || Math.abs(tgt.y - cur.y) > 0.001;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // fully tilted when the cursor is ~35% of the screen away from the photo
      tgt.x = clamp((e.clientX - cx) / (window.innerWidth * 0.35), -1, 1);
      tgt.y = clamp((e.clientY - cy) / (window.innerHeight * 0.35), -1, 1);
      kick();
    };
    const onLeave = () => {
      tgt.x = 0;
      tgt.y = 0;
      kick();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [stageRef, maxX, maxY]);
}

/* ─────────────────────────────────────────────────────────────
   2) Cloudy 3D orbs that chase the mouse
   Three soft spheres with different "weight": a big blurry cloud,
   a mid cloud and a small glossy sphere. They stretch in the
   direction of movement and shrink back when the mouse stops.
   ───────────────────────────────────────────────────────────── */
const ORBS = [
  { size: 300, ease: 0.045, cls: "cloud-orb cloud-orb--big" },
  { size: 170, ease: 0.085, cls: "cloud-orb cloud-orb--mid" },
  { size: 54, ease: 0.2, cls: "cloud-orb cloud-orb--core" },
];

export function CursorClouds() {
  const refs = useRef([]);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (reduceMotion() || isTouch()) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const orbs = ORBS.map((o) => ({ ...o, x: pos.x, y: pos.y }));
    let raf = 0;

    const tick = () => {
      let busy = false;
      orbs.forEach((o, i) => {
        const dx = pos.x - o.x;
        const dy = pos.y - o.y;
        o.x += dx * o.ease;
        o.y += dy * o.ease;
        const speed = Math.hypot(dx, dy);
        const stretch = clamp(speed / 140, 0, 0.55);
        const angle = Math.atan2(dy, dx);
        const el = refs.current[i];
        if (el) {
          el.style.transform = `translate3d(${o.x - o.size / 2}px, ${o.y - o.size / 2}px, 0) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.45})`;
        }
        if (speed > 0.4) busy = true;
      });
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (wrapRef.current) wrapRef.current.style.opacity = "1";
      kick();
    };
    const onLeave = () => {
      if (wrapRef.current) wrapRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="cloud-layer" aria-hidden="true">
      {ORBS.map((o, i) => (
        <span
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className={o.cls}
          style={{ width: o.size, height: o.size }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   3) Scroll-driven 3D
   Every section's content ([data-depth]) swings in like a card on
   a drum: it leans back and sinks while entering the viewport and
   tips away again while leaving, then sits perfectly flat.
   ───────────────────────────────────────────────────────────── */
export function useScrollDepth() {
  useEffect(() => {
    if (reduceMotion()) return;
    const layers = Array.from(document.querySelectorAll("[data-depth]"));
    let queued = false;

    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return;

        const enter = clamp((vh - r.top) / (vh * 0.6), 0, 1);
        const exit = clamp(r.bottom / (vh * 0.6), 0, 1);
        const t = Math.min(enter, exit);
        const e = t * t * (3 - 2 * t); // smoothstep
        const entering = enter <= exit;

        if (e > 0.995) {
          el.style.transform = "";
          el.style.willChange = "";
          return;
        }
        const rot = (1 - e) * 9 * (entering ? 1 : -1);
        el.style.willChange = "transform";
        el.style.transformOrigin = entering ? "50% 0%" : "50% 100%";
        el.style.transform = `perspective(1400px) rotateX(${rot.toFixed(2)}deg) translateZ(${(-(1 - e) * 80).toFixed(1)}px) scale(${(0.95 + 0.05 * e).toFixed(4)})`;
      });
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}
